import { create } from 'zustand';
import { SimulationTask, User, Alert, DailyStatistics, ParameterRecommendation, MeshAdjustmentLog, SimulationResult, SimulationStatus } from '../../shared/types';
import { mockTasks, mockUser, mockAlerts, mockDailyStats, mockRecommendations, mockMeshLogs, generateMockResult } from '../data/mockData';

interface AppState {
  user: User | null;
  tasks: SimulationTask[];
  alerts: Alert[];
  dailyStats: DailyStatistics[];
  recommendations: ParameterRecommendation[];
  currentTask: SimulationTask | null;
  meshLogs: MeshAdjustmentLog[];
  simulationResult: SimulationResult | null;
  isLoading: boolean;
  sidebarCollapsed: boolean;

  setUser: (user: User | null) => void;
  setTasks: (tasks: SimulationTask[]) => void;
  setCurrentTask: (task: SimulationTask | null) => void;
  setAlerts: (alerts: Alert[]) => void;
  setMeshLogs: (logs: MeshAdjustmentLog[]) => void;
  setSimulationResult: (result: SimulationResult | null) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  toggleSidebar: () => void;

  addTask: (task: SimulationTask) => void;
  updateTaskStatus: (taskId: string, status: SimulationStatus) => void;
  updateTaskProgress: (taskId: string, progress: number, currentStep: number) => void;
  acknowledgeAlert: (alertId: string) => void;
  getTaskById: (taskId: string) => SimulationTask | undefined;
  getAlertsForTask: (taskId: string) => Alert[];
  getMeshLogsForTask: (taskId: string) => MeshAdjustmentLog[];
  loadTaskResult: (taskId: string) => void;

  login: () => void;
  logout: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  tasks: [],
  alerts: [],
  dailyStats: [],
  recommendations: [],
  currentTask: null,
  meshLogs: [],
  simulationResult: null,
  isLoading: false,
  sidebarCollapsed: false,

  setUser: (user) => set({ user }),
  setTasks: (tasks) => set({ tasks }),
  setCurrentTask: (task) => set({ currentTask: task }),
  setAlerts: (alerts) => set({ alerts }),
  setMeshLogs: (logs) => set({ meshLogs: logs }),
  setSimulationResult: (result) => set({ simulationResult: result }),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  
  updateTaskStatus: (taskId, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status } : t)
  })),

  updateTaskProgress: (taskId, progress, currentStep) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, progress, currentStep } : t)
  })),

  acknowledgeAlert: (alertId) => set((state) => ({
    alerts: state.alerts.map(a => a.id === alertId ? { ...a, acknowledged: true } : a)
  })),

  getTaskById: (taskId) => get().tasks.find(t => t.id === taskId),
  getAlertsForTask: (taskId) => get().alerts.filter(a => a.taskId === taskId),
  getMeshLogsForTask: (taskId) => get().meshLogs.filter(l => l.taskId === taskId),

  loadTaskResult: (taskId) => {
    const result = generateMockResult(taskId);
    set({ simulationResult: result });
  },

  login: () => {
    set({
      user: mockUser,
      tasks: mockTasks,
      alerts: mockAlerts,
      dailyStats: mockDailyStats,
      recommendations: mockRecommendations,
      meshLogs: mockMeshLogs,
    });
  },

  logout: () => {
    set({
      user: null,
      tasks: [],
      alerts: [],
      currentTask: null,
      meshLogs: [],
      simulationResult: null,
    });
  },
}));
