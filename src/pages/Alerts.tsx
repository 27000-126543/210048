import { useStore } from '../store/useStore';
import { AlertTriangle, AlertCircle, Check, Bell, X } from 'lucide-react';
import { cn } from '../lib/utils';

export function Alerts() {
  const { alerts, acknowledgeAlert } = useStore();

  const typeLabels: Record<string, string> = {
    rock_failure: '岩石破裂预警',
    divergence: '数值发散',
    system_error: '系统错误',
  };

  const severityColors: Record<string, string> = {
    warning: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    critical: 'bg-warning-500/20 text-warning-400 border-warning-500/30',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">预警中心</h1>
          <p className="text-gray-400 mt-1">系统预警与异常通知</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-warning-500/20 text-warning-400 rounded-lg border border-warning-500/30">
            <Bell size={18} />
            <span className="font-medium">{alerts.filter(a => !a.acknowledged).length} 条未读</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
              <AlertTriangle size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {alerts.filter(a => a.type === 'rock_failure').length}
              </p>
              <p className="text-sm text-gray-400">岩石破裂预警</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-warning-500/20 flex items-center justify-center">
              <AlertCircle size={20} className="text-warning-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {alerts.filter(a => a.type === 'divergence').length}
              </p>
              <p className="text-sm text-gray-400">数值发散</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <X size={20} className="text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">
                {alerts.filter(a => a.type === 'system_error').length}
              </p>
              <p className="text-sm text-gray-400">系统错误</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h3 className="font-semibold text-white">预警列表</h3>
        </div>
        <div className="divide-y divide-white/5">
          {alerts.map((alert) => (
            <div 
              key={alert.id}
              className={cn(
                "p-6 hover:bg-white/5 transition-colors",
                !alert.acknowledged && "bg-accent-500/5"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                  alert.severity === 'critical' ? "bg-warning-500/20" : "bg-yellow-500/20"
                )}>
                  {alert.type === 'rock_failure' ? (
                    <AlertTriangle size={20} className={alert.severity === 'critical' ? "text-warning-400" : "text-yellow-400"} />
                  ) : (
                    <AlertCircle size={20} className={alert.severity === 'critical' ? "text-warning-400" : "text-yellow-400"} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium text-white">{alert.message}</h4>
                        <span className={cn(
                          "px-2 py-0.5 text-xs rounded border",
                          severityColors[alert.severity]
                        )}>
                          {alert.severity === 'critical' ? '严重' : '警告'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {typeLabels[alert.type]}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                        <span>任务 ID: {alert.taskId}</span>
                        {alert.step !== undefined && (
                          <span>时间步: {alert.step}</span>
                        )}
                        {alert.strainRate !== undefined && (
                          <span>应变率: {alert.strainRate.toFixed(3)}</span>
                        )}
                        <span>{new Date(alert.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                    {!alert.acknowledged && (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-accent-500/20 text-accent-400 rounded-lg text-sm hover:bg-accent-500/30 transition-colors"
                      >
                        <Check size={14} />
                        确认
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="p-12 text-center">
              <Bell size={48} className="text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">暂无预警信息</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
