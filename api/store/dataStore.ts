import type {
  User,
  Team,
  SimulationTask,
  Alert,
  ApprovalRecord,
  MeshAdjustmentLog,
  ParameterRecommendation,
  DailyStatistics,
  SimulationResult,
} from '../../shared/types.js';

interface UploadedFile {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  uploadedBy: string;
  taskId?: string;
  category: 'viscosityStructure' | 'thermalBoundary' | 'initialTemperature' | 'other';
  createdAt: Date;
}

type CollectionName =
  | 'users'
  | 'teams'
  | 'tasks'
  | 'alerts'
  | 'approvalRecords'
  | 'meshAdjustmentLogs'
  | 'recommendations'
  | 'uploadedFiles'
  | 'simulationResults'
  | 'dailyStatistics';

type CollectionItem<C extends CollectionName> = {
  users: User;
  teams: Team;
  tasks: SimulationTask;
  alerts: Alert;
  approvalRecords: ApprovalRecord;
  meshAdjustmentLogs: MeshAdjustmentLog;
  recommendations: ParameterRecommendation;
  uploadedFiles: UploadedFile;
  simulationResults: SimulationResult;
  dailyStatistics: DailyStatistics;
}[C];

class DataStore {
  private users: User[] = [];
  private teams: Team[] = [];
  private tasks: SimulationTask[] = [];
  private alerts: Alert[] = [];
  private approvalRecords: ApprovalRecord[] = [];
  private meshAdjustmentLogs: MeshAdjustmentLog[] = [];
  private recommendations: ParameterRecommendation[] = [];
  private uploadedFiles: UploadedFile[] = [];
  private simulationResults: SimulationResult[] = [];
  private dailyStatistics: DailyStatistics[] = [];

  constructor() {
    this.seed();
  }

  private seed(): void {
    this.users = [
      {
        id: 'user-1',
        email: 'zhang.wei@geodyn.edu.cn',
        name: '张伟',
        role: 'postdoc',
        teamId: 'team-1',
        teamName: '地球动力学研究组',
      },
      {
        id: 'user-2',
        email: 'li.ming@geodyn.edu.cn',
        name: '李明',
        role: 'graduate',
        teamId: 'team-1',
        teamName: '地球动力学研究组',
      },
      {
        id: 'user-3',
        email: 'wang.fang@geodyn.edu.cn',
        name: '王芳',
        role: 'professor',
        teamId: 'team-1',
        teamName: '地球动力学研究组',
      },
      {
        id: 'user-4',
        email: 'chen.ys@geodyn.edu.cn',
        name: '陈院士',
        role: 'chief_scientist',
        teamId: 'team-1',
        teamName: '地球动力学研究组',
      },
    ];

    this.teams = [
      {
        id: 'team-1',
        name: '地球动力学研究组',
        description: '专注于地幔对流数值模拟与地球动力学过程研究',
        createdBy: 'user-3',
        memberCount: 4,
        taskQuota: 10,
        isSuspended: false,
        consecutiveFailures: 0,
      },
    ];

    this.tasks = [
      {
        id: 'task-1',
        name: '上地幔对流模拟 - 高瑞利数',
        description: '研究瑞利数为1e6时的地幔对流模式，重点关注全地幔对流中的热柱结构',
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
        description: '分析太平洋板块边界的应力集中区域，验证俯冲带应力场观测数据',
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
        description: '核幔边界热异常导致的地幔柱形成研究，探讨D"层热不稳定性',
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
        description: '测试不同粘滞性剖面对俯冲动力学的影响，对比指数型与分段线性模型',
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
        description: '高应变率下岩石圈破裂行为模拟，结合岩石力学实验约束',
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

    this.alerts = [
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
        message: '数值解发散 - 温度场出现非物理值，瑞利数3e6下时间步长0.001不足',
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

    this.approvalRecords = [
      {
        id: 'approval-1',
        taskId: 'task-2',
        level: 'postdoc',
        approverId: 'user-1',
        approverName: '张伟',
        status: 'approved',
        comments: '数据完整性检查通过，温度场与速度场符合物理约束',
        dataIntegrityCheck: {
          allTimeStepsPresent: true,
          fileChecksumsValid: true,
          stressDeviationWithinRange: true,
          energyConservationValid: true,
        },
        timestamp: new Date('2024-05-27T11:30:00'),
      },
      {
        id: 'approval-2',
        taskId: 'task-2',
        level: 'professor',
        approverId: 'user-3',
        approverName: '王芳',
        status: 'approved',
        comments: '批准发布，结果与地震层析成像数据吻合良好',
        dataIntegrityCheck: {
          allTimeStepsPresent: true,
          fileChecksumsValid: true,
          stressDeviationWithinRange: true,
          energyConservationValid: true,
          notes: '最大应力偏差3.2%，在可接受范围内',
        },
        timestamp: new Date('2024-05-28T09:15:00'),
      },
      {
        id: 'approval-3',
        taskId: 'task-1',
        level: 'postdoc',
        approverId: 'user-1',
        approverName: '张伟',
        status: 'pending',
        timestamp: new Date('2024-06-01T09:00:00'),
      },
    ];

    this.meshAdjustmentLogs = [
      {
        id: 'log-1',
        taskId: 'task-1',
        step: 100,
        strainRate: 0.32,
        refinementLevel: 2,
        region: '全球粗网格',
        elementCount: 50000,
        timestamp: new Date('2024-06-04T10:05:00'),
      },
      {
        id: 'log-2',
        taskId: 'task-1',
        step: 250,
        strainRate: 0.41,
        refinementLevel: 3,
        region: '俯冲带区域加密',
        elementCount: 75000,
        timestamp: new Date('2024-06-04T11:20:00'),
      },
      {
        id: 'log-3',
        taskId: 'task-1',
        step: 450,
        strainRate: 0.48,
        refinementLevel: 4,
        region: '西北太平洋局部加密',
        elementCount: 120000,
        timestamp: new Date('2024-06-04T12:45:00'),
      },
      {
        id: 'log-4',
        taskId: 'task-1',
        step: 620,
        strainRate: 0.52,
        refinementLevel: 5,
        region: '破裂危险区超密网格',
        elementCount: 180000,
        timestamp: new Date('2024-06-04T13:55:00'),
      },
    ];

    this.recommendations = [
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
        reasoning: '粘滞性比在80-150范围内模拟结果与地震波速异常观测数据拟合度最佳',
        createdAt: new Date('2024-06-04T09:00:00'),
      },
      {
        id: 'rec-3',
        parameter: 'rockFailureThreshold',
        suggestedRange: { min: 0.35, max: 0.55 },
        confidence: 0.92,
        historicalDataCount: 62,
        reasoning: '根据实验室岩石力学实验数据，岩石圈破裂阈值建议设置在0.35-0.55之间',
        createdAt: new Date('2024-06-04T09:00:00'),
      },
    ];

    this.uploadedFiles = [
      {
        id: 'file-visc-1',
        originalName: 'viscosity_model_v3.h5',
        mimeType: 'application/x-hdf5',
        size: 15728640,
        uploadedBy: 'user-1',
        taskId: 'task-1',
        category: 'viscosityStructure',
        createdAt: new Date('2024-06-01T08:45:00'),
      },
      {
        id: 'file-therm-1',
        originalName: 'thermal_boundary_2024.dat',
        mimeType: 'text/plain',
        size: 204800,
        uploadedBy: 'user-1',
        taskId: 'task-1',
        category: 'thermalBoundary',
        createdAt: new Date('2024-06-01T08:46:00'),
      },
      {
        id: 'file-temp-1',
        originalName: 'initial_temp_field.nc',
        mimeType: 'application/x-netcdf',
        size: 8388608,
        uploadedBy: 'user-1',
        taskId: 'task-1',
        category: 'initialTemperature',
        createdAt: new Date('2024-06-01T08:47:00'),
      },
      {
        id: 'file-visc-2',
        originalName: 'pacific_viscosity.h5',
        mimeType: 'application/x-hdf5',
        size: 10485760,
        uploadedBy: 'user-2',
        taskId: 'task-2',
        category: 'viscosityStructure',
        createdAt: new Date('2024-05-25T09:30:00'),
      },
      {
        id: 'file-visc-5',
        originalName: 'lithosphere_visc.h5',
        mimeType: 'application/x-hdf5',
        size: 20971520,
        uploadedBy: 'user-2',
        taskId: 'task-5',
        category: 'viscosityStructure',
        createdAt: new Date('2024-05-30T10:50:00'),
      },
    ];

    this.simulationResults = [
      {
        id: 'result-task-2',
        taskId: 'task-2',
        temperatureField: [],
        velocityField: [],
        stressField: [],
        metadata: {
          maxTemperature: 1.0,
          minTemperature: 0.2,
          maxVelocity: 0.08,
          maxStress: 0.65,
        },
      },
    ];

    this.dailyStatistics = [
      {
        date: '2024-05-28',
        tasksCompleted: 2,
        tasksFailed: 0,
        averageDuration: 3.9,
        stressDeviationDistribution: [0.12, 0.18, 0.28, 0.30, 0.08, 0.04],
      },
      {
        date: '2024-05-29',
        tasksCompleted: 3,
        tasksFailed: 0,
        averageDuration: 4.2,
        stressDeviationDistribution: [0.1, 0.15, 0.25, 0.35, 0.1, 0.05],
      },
      {
        date: '2024-05-30',
        tasksCompleted: 2,
        tasksFailed: 1,
        averageDuration: 5.1,
        stressDeviationDistribution: [0.05, 0.2, 0.3, 0.25, 0.15, 0.05],
      },
      {
        date: '2024-05-31',
        tasksCompleted: 4,
        tasksFailed: 0,
        averageDuration: 3.8,
        stressDeviationDistribution: [0.15, 0.25, 0.3, 0.2, 0.08, 0.02],
      },
      {
        date: '2024-06-01',
        tasksCompleted: 3,
        tasksFailed: 0,
        averageDuration: 4.5,
        stressDeviationDistribution: [0.1, 0.2, 0.35, 0.2, 0.1, 0.05],
      },
      {
        date: '2024-06-02',
        tasksCompleted: 1,
        tasksFailed: 1,
        averageDuration: 6.2,
        stressDeviationDistribution: [0.05, 0.15, 0.25, 0.3, 0.2, 0.05],
      },
      {
        date: '2024-06-03',
        tasksCompleted: 2,
        tasksFailed: 0,
        averageDuration: 4.0,
        stressDeviationDistribution: [0.12, 0.22, 0.32, 0.2, 0.1, 0.04],
      },
    ];
  }

  private getCollection<C extends CollectionName>(name: C): CollectionItem<C>[] {
    const collections: Record<CollectionName, unknown[]> = {
      users: this.users,
      teams: this.teams,
      tasks: this.tasks,
      alerts: this.alerts,
      approvalRecords: this.approvalRecords,
      meshAdjustmentLogs: this.meshAdjustmentLogs,
      recommendations: this.recommendations,
      uploadedFiles: this.uploadedFiles,
      simulationResults: this.simulationResults,
      dailyStatistics: this.dailyStatistics,
    };
    return collections[name] as CollectionItem<C>[];
  }

  getAll<C extends CollectionName>(collection: C): CollectionItem<C>[] {
    return [...this.getCollection(collection)];
  }

  getById<C extends CollectionName>(collection: C, id: string): CollectionItem<C> | undefined {
    const items = this.getCollection(collection);
    return items.find((item) => (item as { id: string }).id === id) as CollectionItem<C> | undefined;
  }

  create<C extends CollectionName>(collection: C, item: CollectionItem<C>): CollectionItem<C> {
    const items = this.getCollection(collection) as CollectionItem<C>[];
    items.push(item);
    return item;
  }

  update<C extends CollectionName>(collection: C, id: string, updates: Partial<CollectionItem<C>>): CollectionItem<C> | undefined {
    const items = this.getCollection(collection) as (CollectionItem<C> & { id: string })[];
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return undefined;
    items[index] = { ...items[index], ...updates };
    return items[index];
  }

  delete<C extends CollectionName>(collection: C, id: string): boolean {
    const items = this.getCollection(collection) as (CollectionItem<C> & { id: string })[];
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    items.splice(index, 1);
    return true;
  }

  getTasksByTeam(teamId: string): SimulationTask[] {
    return this.tasks.filter((t) => t.teamId === teamId);
  }

  getTasksByStatus(status: SimulationTask['status']): SimulationTask[] {
    return this.tasks.filter((t) => t.status === status);
  }

  getAlertsByTask(taskId: string): Alert[] {
    return this.alerts.filter((a) => a.taskId === taskId);
  }

  getUnacknowledgedAlerts(): Alert[] {
    return this.alerts.filter((a) => !a.acknowledged);
  }

  getApprovalRecordsByTask(taskId: string): ApprovalRecord[] {
    return this.approvalRecords.filter((r) => r.taskId === taskId);
  }

  getMeshLogsByTask(taskId: string): MeshAdjustmentLog[] {
    return this.meshAdjustmentLogs.filter((l) => l.taskId === taskId);
  }

  getResultsByTask(taskId: string): SimulationResult[] {
    return this.simulationResults.filter((r) => r.taskId === taskId);
  }

  getTeamConsecutiveFailures(teamId: string): number {
    const team = this.teams.find((t) => t.id === teamId);
    return team?.consecutiveFailures ?? 0;
  }

  incrementTeamFailures(teamId: string): number {
    const team = this.teams.find((t) => t.id === teamId);
    if (!team) return 0;
    team.consecutiveFailures += 1;
    return team.consecutiveFailures;
  }

  resetTeamFailures(teamId: string): void {
    const team = this.teams.find((t) => t.id === teamId);
    if (team) team.consecutiveFailures = 0;
  }

  suspendTeam(teamId: string): void {
    const team = this.teams.find((t) => t.id === teamId);
    if (team) team.isSuspended = true;
  }

  getRecommendationsByParameter(param: string): ParameterRecommendation[] {
    return this.recommendations.filter((r) => r.parameter === param);
  }

  recordDailyStats(): void {
    const today = new Date().toISOString().split('T')[0];
    const existing = this.dailyStatistics.find((s) => s.date === today);

    const completedToday = this.tasks.filter(
      (t) => t.status === 'completed' && t.completedAt && t.completedAt.toISOString().split('T')[0] === today
    ).length;
    const failedToday = this.tasks.filter(
      (t) => t.status === 'error' && t.updatedAt.toISOString().split('T')[0] === today
    ).length;

    const completedTasks = this.tasks.filter((t) => t.status === 'completed' && t.completedAt);
    const averageDuration = completedTasks.length > 0
      ? completedTasks.reduce((sum, t) => {
          const duration = (t.completedAt!.getTime() - t.createdAt.getTime()) / (1000 * 60 * 60);
          return sum + duration;
        }, 0) / completedTasks.length
      : 0;

    const stats: DailyStatistics = {
      date: today,
      tasksCompleted: completedToday,
      tasksFailed: failedToday,
      averageDuration: Math.round(averageDuration * 100) / 100,
      stressDeviationDistribution: [0.1, 0.2, 0.3, 0.25, 0.1, 0.05],
    };

    if (existing) {
      Object.assign(existing, stats);
    } else {
      this.dailyStatistics.push(stats);
    }
  }
}

export const db = new DataStore();
