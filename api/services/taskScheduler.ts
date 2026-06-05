import type {
  SimulationStatus,
  SimulationTask,
  MeshAdjustmentLog,
  Alert,
} from '../../shared/types.js'
import { db } from '../store/dataStore.js'
import {
  MantleConvectionSolver,
  MeshGenerator,
  FileParser,
  createDefaultTemperatureField,
  createDefaultViscosityProfile,
} from './solver.js'
import { handleDivergence } from './divergenceDetector.js'

interface SolverStepResult {
  strainRate: number
  isDiverged: boolean
  temperature: number[][]
  velocity: { u: number; v: number; w: number }[][]
  pressure: number[][]
  stress: number[][]
  maxTemperature: number
  minTemperature: number
  maxVelocity: number
  maxStress: number
}

interface MeshRefinementResult {
  refined: boolean
  level: number
  region: string
  elementCount: number
}

interface ActiveSolver {
  solver: MantleConvectionSolver
  mesh: any
  intervalId: NodeJS.Timeout | null
}

const ValidTransitions: Record<SimulationStatus, SimulationStatus[]> = {
  pending_submission: ['mesh_generation', 'error'],
  mesh_generation: ['initialization', 'error'],
  initialization: ['convection_iteration', 'error'],
  convection_iteration: ['completed', 'error'],
  completed: [],
  error: [],
}

const MESH_GENERATION_DELAY = 2000
const INITIALIZATION_DELAY = 1000
const ITERATION_TICK_MS = 200

class TaskScheduler {
  private activeSolvers: Map<string, ActiveSolver> = new Map()

  private transition(taskId: string, newStatus: SimulationStatus): void {
    const task = db.getTask(taskId)
    if (!task) {
      throw new Error(`Task ${taskId} not found`)
    }
    const allowed = ValidTransitions[task.status]
    if (!allowed.includes(newStatus)) {
      throw new Error(
        `Invalid state transition: ${task.status} → ${newStatus} for task ${taskId}`
      )
    }
    db.updateTask(taskId, { status: newStatus, updatedAt: new Date() })
  }

  async submitTask(taskId: string): Promise<void> {
    this.transition(taskId, 'mesh_generation')

    const task = db.getTask(taskId)
    if (!task) return

    const meshGenerator = new MeshGenerator(task.parameters)

    await new Promise<void>((resolve) => setTimeout(resolve, MESH_GENERATION_DELAY))

    const mesh = meshGenerator.generate()

    const temperatureField = createDefaultTemperatureField(mesh)
    const viscosityProfile = createDefaultViscosityProfile(mesh)

    const solver = new MantleConvectionSolver(
      mesh,
      task.parameters,
      temperatureField,
      viscosityProfile
    )

    this.activeSolvers.set(taskId, { solver, mesh, intervalId: null })

    this.transition(taskId, 'initialization')
    await this.initializeTask(taskId)
  }

  private async initializeTask(taskId: string): Promise<void> {
    const entry = this.activeSolvers.get(taskId)
    if (!entry) return

    await new Promise<void>((resolve) => setTimeout(resolve, INITIALIZATION_DELAY))

    entry.solver.initialize()

    this.transition(taskId, 'convection_iteration')
    this.startIteration(taskId)
  }

  startIteration(taskId: string): void {
    const entry = this.activeSolvers.get(taskId)
    if (!entry) return

    const task = db.getTask(taskId)
    if (!task) return

    const { solver, mesh } = entry
    const {
      totalSteps,
      rockFailureThreshold,
      meshRefinementStrategy,
      outputFrequency,
    } = task.parameters

    let currentStep = task.currentStep ?? 0

    const intervalId = setInterval(() => {
      try {
        currentStep++

        const result = solver.step() as SolverStepResult

        const progress = Math.round((currentStep / totalSteps) * 100)
        db.updateTask(taskId, {
          currentStep,
          progress,
          updatedAt: new Date(),
        })

        if (result.strainRate > rockFailureThreshold) {
          const alert: Alert = {
            id: crypto.randomUUID(),
            taskId,
            type: 'rock_failure',
            severity: 'critical',
            message: `Step ${currentStep}: strain rate ${result.strainRate.toFixed(4)} exceeds threshold ${rockFailureThreshold}`,
            step: currentStep,
            strainRate: result.strainRate,
            acknowledged: false,
            timestamp: new Date(),
          }
          db.createAlert(alert)
        }

        if (meshRefinementStrategy === 'adaptive') {
          const refinement = mesh.refineMesh(
            result.strainRate
          ) as MeshRefinementResult
          if (refinement.refined) {
            const log: MeshAdjustmentLog = {
              id: crypto.randomUUID(),
              taskId,
              step: currentStep,
              strainRate: result.strainRate,
              refinementLevel: refinement.level,
              region: refinement.region,
              elementCount: refinement.elementCount,
              timestamp: new Date(),
            }
            db.createMeshAdjustmentLog(log)
          }
        }

        if (currentStep % outputFrequency === 0) {
          db.storeIntermediateResult(taskId, currentStep, result)
        }

        if (result.isDiverged) {
          clearInterval(intervalId)
          entry.intervalId = null
          this.transition(taskId, 'error')
          db.updateTask(taskId, { updatedAt: new Date() })
          handleDivergence(taskId)
          return
        }

        if (currentStep >= totalSteps) {
          clearInterval(intervalId)
          entry.intervalId = null
          this.transition(taskId, 'completed')
          db.updateTask(taskId, {
            progress: 100,
            completedAt: new Date(),
            updatedAt: new Date(),
          })
          return
        }
      } catch {
        clearInterval(intervalId)
        entry.intervalId = null
        this.transition(taskId, 'error')
        db.updateTask(taskId, { updatedAt: new Date() })
        handleDivergence(taskId)
      }
    }, ITERATION_TICK_MS)

    entry.intervalId = intervalId
  }

  cancelTask(taskId: string): void {
    const entry = this.activeSolvers.get(taskId)
    if (entry?.intervalId) {
      clearInterval(entry.intervalId)
      entry.intervalId = null
    }
    this.activeSolvers.delete(taskId)
  }

  getTaskProgress(
    taskId: string
  ): { status: SimulationStatus; currentStep: number; progress: number } | null {
    const task = db.getTask(taskId)
    if (!task) return null
    return {
      status: task.status,
      currentStep: task.currentStep ?? 0,
      progress: task.progress,
    }
  }

  shutdown(): void {
    for (const entry of this.activeSolvers.values()) {
      if (entry.intervalId) {
        clearInterval(entry.intervalId)
      }
    }
    this.activeSolvers.clear()
  }
}

export const scheduler = new TaskScheduler()
