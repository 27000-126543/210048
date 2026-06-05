import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Play, 
  FileText, 
  Grid3X3, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  FileDown
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { StatusBadge } from '../components/StatusBadge';
import { SimulationStatus } from '../../shared/types';
import { cn } from '../lib/utils';

const statusSteps: { status: SimulationStatus; label: string; icon: any }[] = [
  { status: 'pending_submission', label: '待提交', icon: Clock },
  { status: 'mesh_generation', label: '网格生成', icon: Grid3X3 },
  { status: 'initialization', label: '初始化', icon: Activity },
  { status: 'convection_iteration', label: '对流迭代', icon: Play },
  { status: 'completed', label: '已完成', icon: CheckCircle },
];

export function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, getAlertsForTask, getMeshLogsForTask, loadTaskResult, simulationResult, setCurrentTask } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'monitor' | 'logs' | 'results'>('overview');
  
  const task = getTaskById(id || '');
  const alerts = getAlertsForTask(id || '');
  const meshLogs = getMeshLogsForTask(id || '');

  useEffect(() => {
    if (task) {
      setCurrentTask(task);
      if (task.status === 'completed') {
        loadTaskResult(task.id);
      }
    }
  }, [task, id]);

  if (!task) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-400">任务不存在</p>
      </div>
    );
  }

  const currentStepIndex = statusSteps.findIndex(s => s.status === task.status);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/tasks')}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-white">{task.name}</h1>
            <StatusBadge status={task.status} />
          </div>
          <p className="text-gray-400 mt-1">{task.description}</p>
        </div>
        <div className="flex items-center gap-3">
          {task.status === 'completed' && (
            <button className="flex items-center gap-2 px-4 py-2 bg-accent-500/20 text-accent-400 rounded-lg border border-accent-500/30 hover:bg-accent-500/30 transition-colors">
              <FileDown size={18} />
              下载报告
            </button>
          )}
          {task.status === 'pending_submission' && (
            <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
              <Play size={18} />
              提交任务
            </button>
          )}
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="text-sm font-medium text-gray-400 mb-6">任务状态</h3>
        <div className="relative">
          <div className="absolute top-4 left-8 right-8 h-0.5 bg-dark-700">
            <div 
              className="h-full bg-gradient-to-r from-accent-500 to-primary-500 transition-all duration-500"
              style={{ width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%` }}
            />
          </div>
          <div className="flex justify-between">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.status} className="flex flex-col items-center z-10">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                    isActive 
                      ? "bg-gradient-to-br from-accent-500 to-primary-500 text-white" 
                      : "bg-dark-700 text-gray-500",
                    isCurrent && "ring-4 ring-accent-500/30"
                  )}>
                    <Icon size={16} />
                  </div>
                  <span className={cn(
                    "mt-3 text-sm font-medium",
                    isActive ? "text-white" : "text-gray-500"
                  )}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {task.status !== 'completed' && task.status !== 'pending_submission' && task.status !== 'error' && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">计算进度</span>
              <span className="text-sm text-white font-medium">{task.progress}%</span>
            </div>
            <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full transition-all duration-500 progress-glow"
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
              <span>步数: {task.currentStep} / {task.totalSteps}</span>
              <span>预计剩余: 约 {Math.ceil((100 - task.progress) / 10)} 分钟</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-1 p-1 bg-dark-700/50 rounded-xl w-fit">
        {(['overview', 'monitor', 'logs', 'results'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === tab
                ? "bg-accent-500/20 text-accent-400"
                : "text-gray-400 hover:text-white"
            )}
          >
            {tab === 'overview' && '概览'}
            {tab === 'monitor' && '实时监控'}
            {tab === 'logs' && '网格日志'}
            {tab === 'results' && '结果分析'}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">模拟参数</h3>
            <div className="space-y-4">
              {[
                { label: '瑞利数', value: task.parameters.rayleighNumber.toExponential() },
                { label: '粘性比', value: task.parameters.viscosityRatio.toString() },
                { label: '时间步长', value: task.parameters.timeStep.toString() },
                { label: '总步数', value: task.parameters.totalSteps.toString() },
                { label: '岩石破裂阈值', value: task.parameters.rockFailureThreshold.toString() },
                { label: '网格策略', value: task.parameters.meshRefinementStrategy === 'adaptive' ? '自适应加密' : '固定网格' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-white font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">输入文件</h3>
              <div className="space-y-3">
                {task.fileNames && Object.entries(task.fileNames).map(([key, name]) => (
                  <div key={key} className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center">
                      <FileText size={20} className="text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">{name}</p>
                      <p className="text-xs text-gray-500">
                        {key === 'viscosityStructure' && '粘性结构'}
                        {key === 'thermalBoundary' && '热边界条件'}
                        {key === 'initialTemperature' && '初始温度场'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {alerts.length > 0 && (
              <div className="glass-card rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">预警信息</h3>
                  <span className="px-2 py-1 bg-warning-500/20 text-warning-400 text-xs rounded-full">
                    {alerts.length} 条
                  </span>
                </div>
                <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-thin">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id}
                      className={cn(
                        "p-3 rounded-lg border",
                        alert.severity === 'critical' 
                          ? "bg-warning-500/10 border-warning-500/30" 
                          : "bg-yellow-500/10 border-yellow-500/30"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle size={18} className={cn(
                          "flex-shrink-0 mt-0.5",
                          alert.severity === 'critical' ? "text-warning-400" : "text-yellow-400"
                        )} />
                        <div className="flex-1">
                          <p className="text-sm text-white">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            第 {alert.step} 步 · {new Date(alert.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'monitor' && (
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">实时监控</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="aspect-video rounded-xl bg-dark-800 flex items-center justify-center border border-white/10">
              <div className="text-center">
                <Activity size={48} className="text-accent-400 mx-auto mb-3 animate-pulse" />
                <p className="text-gray-400">温度场可视化</p>
                <p className="text-sm text-gray-500 mt-1">计算进行中...</p>
              </div>
            </div>
            <div className="aspect-video rounded-xl bg-dark-800 flex items-center justify-center border border-white/10">
              <div className="text-center">
                <Grid3X3 size={48} className="text-primary-400 mx-auto mb-3" />
                <p className="text-gray-400">速度矢量场</p>
                <p className="text-sm text-gray-500 mt-1">当前显示第 {task.currentStep || 0} 步</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">网格调整日志</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">时间步</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">应变率</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">加密级别</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">区域</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-400">单元数</th>
                </tr>
              </thead>
              <tbody>
                {meshLogs.length > 0 ? meshLogs.map((log) => (
                  <tr key={log.id} className="border-b border-white/5">
                    <td className="px-4 py-3 text-white font-mono">{log.step}</td>
                    <td className="px-4 py-3">
                      <span className={cn(
                        "font-mono",
                        log.strainRate > 0.5 ? "text-warning-400" : "text-white"
                      )}>
                        {log.strainRate.toFixed(3)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-accent-500/20 text-accent-400 text-sm rounded">
                        Lv.{log.refinementLevel}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-white">{log.region}</td>
                    <td className="px-4 py-3 text-white font-mono">{log.elementCount.toLocaleString()}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-gray-400">
                      暂无网格调整记录
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'results' && (
        <div className="glass-card rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">结果分析</h3>
          {simulationResult ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-gray-400">最高温度</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {simulationResult.metadata.maxTemperature.toFixed(2)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-gray-400">最低温度</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {simulationResult.metadata.minTemperature.toFixed(2)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-gray-400">最大速度</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {simulationResult.metadata.maxVelocity.toFixed(4)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-gray-400">最大应力</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {simulationResult.metadata.maxStress.toFixed(3)}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                  <Download size={18} />
                  导出全场数据
                </button>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors">
                  <FileDown size={18} />
                  生成PDF报告
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">模拟尚未完成，结果数据不可用</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
