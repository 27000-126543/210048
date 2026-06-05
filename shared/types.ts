export type SimulationStatus = 
  | 'pending_submission'
  | 'mesh_generation'
  | 'initialization'
  | 'convection_iteration'
  | 'completed'
  | 'error';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';
export type UserRole = 'graduate' | 'postdoc' | 'professor' | 'chief_scientist' | 'admin';
export type AlertType = 'rock_failure' | 'divergence' | 'system_error';
export type AlertSeverity = 'warning' | 'critical';

export interface SimulationParameters {
  rayleighNumber: number;
  viscosityRatio: number;
  timeStep: number;
  totalSteps: number;
  rockFailureThreshold: number;
  meshRefinementStrategy: 'adaptive' | 'fixed';
  outputFrequency: number;
}

export interface MeshAdjustmentLog {
  id: string;
  taskId: string;
  step: number;
  strainRate: number;
  refinementLevel: number;
  region: string;
  elementCount: number;
  timestamp: Date;
}

export interface Alert {
  id: string;
  taskId: string;
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  step?: number;
  strainRate?: number;
  acknowledged: boolean;
  timestamp: Date;
}

export interface DataIntegrityCheck {
  allTimeStepsPresent: boolean;
  fileChecksumsValid: boolean;
  stressDeviationWithinRange: boolean;
  energyConservationValid: boolean;
  notes?: string;
}

export interface ApprovalRecord {
  id: string;
  taskId: string;
  level: 'postdoc' | 'professor';
  approverId: string;
  approverName?: string;
  status: ApprovalStatus;
  comments?: string;
  dataIntegrityCheck?: DataIntegrityCheck;
  timestamp: Date;
}

export interface SimulationTask {
  id: string;
  name: string;
  description?: string;
  status: SimulationStatus;
  teamId: string;
  teamName?: string;
  createdBy: string;
  createdByName?: string;
  parameters: SimulationParameters;
  fileIds: {
    viscosityStructure: string;
    thermalBoundary: string;
    initialTemperature: string;
  };
  fileNames?: {
    viscosityStructure: string;
    thermalBoundary: string;
    initialTemperature: string;
  };
  progress: number;
  currentStep?: number;
  totalSteps: number;
  meshAdjustmentLogs?: MeshAdjustmentLog[];
  alerts?: Alert[];
  approvalStatus: ApprovalStatus;
  approvalRecords?: ApprovalRecord[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  teamId?: string;
  teamName?: string;
  avatarUrl?: string;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  memberCount: number;
  taskQuota: number;
  isSuspended: boolean;
  consecutiveFailures: number;
}

export interface ParameterRecommendation {
  id: string;
  taskId?: string;
  parameter: string;
  suggestedRange: { min: number; max: number };
  confidence: number;
  historicalDataCount: number;
  reasoning: string;
  createdAt: Date;
}

export interface DailyStatistics {
  date: string;
  tasksCompleted: number;
  tasksFailed: number;
  averageDuration: number;
  stressDeviationDistribution: number[];
}

export interface SimulationResult {
  id: string;
  taskId: string;
  temperatureField: number[][];
  velocityField: { u: number; v: number; w: number }[][];
  stressField: number[][];
  metadata: {
    maxTemperature: number;
    minTemperature: number;
    maxVelocity: number;
    maxStress: number;
  };
}

export const StatusLabels: Record<SimulationStatus, string> = {
  pending_submission: '待提交',
  mesh_generation: '网格生成',
  initialization: '初始化',
  convection_iteration: '对流迭代',
  completed: '已完成',
  error: '异常',
};

export const StatusColors: Record<SimulationStatus, string> = {
  pending_submission: 'bg-gray-500',
  mesh_generation: 'bg-blue-500',
  initialization: 'bg-purple-500',
  convection_iteration: 'bg-accent-500',
  completed: 'bg-green-500',
  error: 'bg-warning-500',
};

export const RoleLabels: Record<UserRole, string> = {
  graduate: '研究生',
  postdoc: '博士后',
  professor: '教授',
  chief_scientist: '首席科学家',
  admin: '管理员',
};
