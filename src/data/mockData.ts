import { SimulationTask, User, Alert, DailyStatistics, ParameterRecommendation, MeshAdjustmentLog, SimulationResult } from '../../shared/types';

export const mockUser: User = {
  id: 'user-1',
  email: 'zhang.wei@university.edu.cn',
  name: '张伟',
  role: 'postdoc',
  teamId: 'team-1',
  teamName: '地球动力学研究组',
};

export const mockTasks: SimulationTask[] = [
  {
    id: 'task-1',
    name: '上地幔对流模拟 - 高瑞利数',
    description: '研究瑞利数为1e6时的地幔对流模式',
    status: 'convection_iteration',
    teamId: 'team-1',
    teamName: '地球动力学研究组',
    createdBy: 'user-1',
    createdByName: '张伟',
    parameters: {
      rayleighNumber: 1e6,
      viscosityRatio: 100,
      timeStep: 0.01,
      totalSteps: 1000,
      rockFailureThreshold: 0.5,
      meshRefinementStrategy: 'adaptive',
      outputFrequency: 10,
    },
    fileIds: {
      viscosityStructure: 'file-visc-1',
      thermalBoundary: 'file-therm-1',
      initialTemperature: 'file-temp-1',
    },
    fileNames: {
      viscosityStructure: 'viscosity_model_v3.h5',
      thermalBoundary: 'thermal_boundary_2024.dat',
      initialTemperature: 'initial_temp_field.nc',
    },
    progress: 67,
    currentStep: 670,
    totalSteps: 1000,
    approvalStatus: 'pending',
    createdAt: new Date('2024-06-01T09:00:00'),
    updatedAt: new Date('2024-06-04T14:30:00'),
  },
  {
    id: 'task-2',
    name: '板块边界应力分布分析',
    description: '分析太平洋板块边界的应力集中区域',
    status: 'completed',
    teamId: 'team-1',
    teamName: '地球动力学研究组',
    createdBy: 'user-2',
    createdByName: '李明',
    parameters: {
      rayleighNumber: 5e5,
      viscosityRatio: 50,
      timeStep: 0.005,
      totalSteps: 500,
      rockFailureThreshold: 0.3,
      meshRefinementStrategy: 'adaptive',
      outputFrequency: 5,
    },
    fileIds: {
      viscosityStructure: 'file-visc-2',
      thermalBoundary: 'file-therm-2',
      initialTemperature: 'file-temp-2',
    },
    fileNames: {
      viscosityStructure: 'pacific_viscosity.h5',
      thermalBoundary: 'plate_boundary_bc.dat',
      initialTemperature: 'slab_temp_init.nc',
    },
    progress: 100,
    currentStep: 500,
    totalSteps: 500,
    approvalStatus: 'approved',
    createdAt: new Date('2024-05-25T10:00:00'),
    updatedAt: new Date('2024-05-28T16:20:00'),
    completedAt: new Date('2024-05-28T16:20:00'),
  },
  {
    id: 'task-3',
    name: '地幔柱形成机制模拟',
    description: '核幔边界热异常导致的地幔柱形成研究',
    status: 'mesh_generation',
    teamId: 'team-1',
    teamName: '地球动力学研究组',
    createdBy: 'user-1',
    createdByName: '张伟',
    parameters: {
      rayleighNumber: 2e6,
      viscosityRatio: 1000,
      timeStep: 0.02,
      totalSteps: 2000,
      rockFailureThreshold: 0.4,
      meshRefinementStrategy: 'adaptive',
      outputFrequency: 20,
    },
    fileIds: {
      viscosityStructure: 'file-visc-3',
      thermalBoundary: 'file-therm-3',
      initialTemperature: 'file-temp-3',
    },
    fileNames: {
      viscosityStructure: 'cmb_viscosity.h5',
      thermalBoundary: 'cmb_heat_flux.dat',
      initialTemperature: 'thermal_anomaly.nc',
    },
    progress: 35,
    currentStep: 0,
    totalSteps: 2000,
    approvalStatus: 'pending',
    createdAt: new Date('2024-06-04T08:00:00'),
    updatedAt: new Date('2024-06-04T10:15:00'),
  },
  {
    id: 'task-4',
    name: '俯冲带粘滞性结构测试',
    description: '测试不同粘滞性剖面对俯冲动力学的影响',
    status: 'pending_submission',
    teamId: 'team-1',
    teamName: '地球动力学研究组',
    createdBy: 'user-3',
    createdByName: '王芳',
    parameters: {
      rayleighNumber: 8e5,
      viscosityRatio: 200,
      timeStep: 0.01,
      totalSteps: 800,
      rockFailureThreshold: 0.45,
      meshRefinementStrategy: 'fixed',
      outputFrequency: 8,
    },
    fileIds: {
      viscosityStructure: 'file-visc-4',
      thermalBoundary: 'file-therm-4',
      initialTemperature: 'file-temp-4',
    },
    fileNames: {
      viscosityStructure: 'subduction_visc_profile.h5',
      thermalBoundary: 'subduction_bc.dat',
      initialTemperature: 'slab_age_temp.nc',
    },
    progress: 0,
    currentStep: 0,
    totalSteps: 800,
    approvalStatus: 'pending',
    createdAt: new Date('2024-06-03T15:30:00'),
    updatedAt: new Date('2024-06-03T15:30:00'),
  },
  {
    id: 'task-5',
    name: '岩石圈破裂阈值研究',
    description: '高应变率下岩石圈破裂行为模拟',
    status: 'error',
    teamId: 'team-1',
    teamName: '地球动力学研究组',
    createdBy: 'user-2',
    createdByName: '李明',
    parameters: {
      rayleighNumber: 3e6,
      viscosityRatio: 500,
      timeStep: 0.001,
      totalSteps: 5000,
      rockFailureThreshold: 0.25,
      meshRefinementStrategy: 'adaptive',
      outputFrequency: 50,
    },
    fileIds: {
      viscosityStructure: 'file-visc-5',
      thermalBoundary: 'file-therm-5',
      initialTemperature: 'file-temp-5',
    },
    fileNames: {
      viscosityStructure: 'lithosphere_visc.h5',
      thermalBoundary: 'surface_gradient.dat',
      initialTemperature: 'geotherm.nc',
    },
    progress: 23,
    currentStep: 1150,
    totalSteps: 5000,
    approvalStatus: 'pending',
    createdAt: new Date('2024-05-30T11:00:00'),
    updatedAt: new Date('2024-06-02T09:45:00'),
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    taskId: 'task-1',
    type: 'rock_failure',
    severity: 'warning',
    message: '检测到西北太平洋区域应变率超过阈值 (0.52 > 0.50)',
    step: 650,
    strainRate: 0.52,
    acknowledged: false,
    timestamp: new Date('2024-06-04T13:20:00'),
  },
  {
    id: 'alert-2',
    taskId: 'task-5',
    type: 'divergence',
    severity: 'critical',
    message: '数值解发散 - 温度场出现非物理值',
    step: 1150,
    acknowledged: true,
    timestamp: new Date('2024-06-02T09:45:00'),
  },
  {
    id: 'alert-3',
    taskId: 'task-1',
    type: 'rock_failure',
    severity: 'warning',
    message: '东太平洋海隆区域应变率接近阈值 (0.48)',
    step: 580,
    strainRate: 0.48,
    acknowledged: true,
    timestamp: new Date('2024-06-04T08:15:00'),
  },
];

export const mockMeshLogs: MeshAdjustmentLog[] = [
  { id: 'log-1', taskId: 'task-1', step: 100, strainRate: 0.32, refinementLevel: 2, region: '全球粗网格', elementCount: 50000, timestamp: new Date('2024-06-04T10:05:00') },
  { id: 'log-2', taskId: 'task-1', step: 250, strainRate: 0.41, refinementLevel: 3, region: '俯冲带区域加密', elementCount: 75000, timestamp: new Date('2024-06-04T11:20:00') },
  { id: 'log-3', taskId: 'task-1', step: 450, strainRate: 0.48, refinementLevel: 4, region: '西北太平洋局部加密', elementCount: 120000, timestamp: new Date('2024-06-04T12:45:00') },
  { id: 'log-4', taskId: 'task-1', step: 620, strainRate: 0.52, refinementLevel: 5, region: '破裂危险区超密网格', elementCount: 180000, timestamp: new Date('2024-06-04T13:55:00') },
];

export const mockDailyStats: DailyStatistics[] = [
  { date: '2024-05-29', tasksCompleted: 3, tasksFailed: 0, averageDuration: 4.2, stressDeviationDistribution: [0.1, 0.15, 0.25, 0.35, 0.1, 0.05] },
  { date: '2024-05-30', tasksCompleted: 2, tasksFailed: 1, averageDuration: 5.1, stressDeviationDistribution: [0.05, 0.2, 0.3, 0.25, 0.15, 0.05] },
  { date: '2024-05-31', tasksCompleted: 4, tasksFailed: 0, averageDuration: 3.8, stressDeviationDistribution: [0.15, 0.25, 0.3, 0.2, 0.08, 0.02] },
  { date: '2024-06-01', tasksCompleted: 3, tasksFailed: 0, averageDuration: 4.5, stressDeviationDistribution: [0.1, 0.2, 0.35, 0.2, 0.1, 0.05] },
  { date: '2024-06-02', tasksCompleted: 1, tasksFailed: 1, averageDuration: 6.2, stressDeviationDistribution: [0.05, 0.15, 0.25, 0.3, 0.2, 0.05] },
  { date: '2024-06-03', tasksCompleted: 2, tasksFailed: 0, averageDuration: 4.0, stressDeviationDistribution: [0.12, 0.22, 0.32, 0.2, 0.1, 0.04] },
  { date: '2024-06-04', tasksCompleted: 1, tasksFailed: 0, averageDuration: 3.5, stressDeviationDistribution: [0.08, 0.18, 0.35, 0.25, 0.1, 0.04] },
];

export const mockRecommendations: ParameterRecommendation[] = [
  {
    id: 'rec-1',
    parameter: 'rayleighNumber',
    suggestedRange: { min: 1.2e6, max: 1.8e6 },
    confidence: 0.87,
    historicalDataCount: 47,
    reasoning: '基于历史数据分析，瑞利数在1.2e6-1.8e6区间内对流模式更稳定且计算效率最优',
    createdAt: new Date('2024-06-04T09:00:00'),
  },
  {
    id: 'rec-2',
    parameter: 'viscosityRatio',
    suggestedRange: { min: 80, max: 150 },
    confidence: 0.79,
    historicalDataCount: 35,
    reasoning: '粘滞性比在80-150范围内模拟结果与观测数据拟合度最佳',
    createdAt: new Date('2024-06-04T09:00:00'),
  },
  {
    id: 'rec-3',
    parameter: 'rockFailureThreshold',
    suggestedRange: { min: 0.35, max: 0.55 },
    confidence: 0.92,
    historicalDataCount: 62,
    reasoning: '根据实验室岩石力学实验数据，破裂阈值建议设置在0.35-0.55之间',
    createdAt: new Date('2024-06-04T09:00:00'),
  },
];

export function generateMockResult(taskId: string): SimulationResult {
  const size = 50;
  const temperatureField: number[][] = [];
  const velocityField: { u: number; v: number; w: number }[][] = [];
  const stressField: number[][] = [];

  for (let i = 0; i < size; i++) {
    temperatureField[i] = [];
    velocityField[i] = [];
    stressField[i] = [];
    for (let j = 0; j < size; j++) {
      const baseTemp = 0.3 + (j / size) * 0.7;
      const perturbation = Math.sin(i * 0.3) * Math.cos(j * 0.2) * 0.1;
      temperatureField[i][j] = baseTemp + perturbation;
      
      const angle = Math.atan2(j - size/2, i - size/2);
      velocityField[i][j] = {
        u: Math.cos(angle) * 0.05,
        v: Math.sin(angle) * 0.05,
        w: perturbation * 0.1,
      };
      
      stressField[i][j] = Math.abs(perturbation) * 2 + Math.random() * 0.1;
    }
  }

  return {
    id: `result-${taskId}`,
    taskId,
    temperatureField,
    velocityField,
    stressField,
    metadata: {
      maxTemperature: 1.0,
      minTemperature: 0.2,
      maxVelocity: 0.1,
      maxStress: 0.8,
    },
  };
}
