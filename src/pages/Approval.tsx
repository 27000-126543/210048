import { useState } from 'react';
import { useStore } from '../store/useStore';
import { CheckCircle, XCircle, Clock, FileText, User, ChevronDown, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Approval() {
  const { tasks, user } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [checks, setChecks] = useState({
    allTimeStepsPresent: true,
    fileChecksumsValid: true,
    stressDeviationWithinRange: true,
    energyConservationValid: true,
  });
  const [comments, setComments] = useState('');

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const pendingTasks = completedTasks.filter(t => t.approvalStatus === 'pending');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">审批中心</h1>
        <p className="text-gray-400 mt-1">模拟结果数据校验与审核</p>
      </div>

      <div className="flex gap-1 p-1 bg-dark-700/50 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('pending')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === 'pending'
              ? "bg-accent-500/20 text-accent-400"
              : "text-gray-400 hover:text-white"
          )}
        >
          <Clock size={16} />
          待办审批
          {pendingTasks.length > 0 && (
            <span className="px-2 py-0.5 bg-warning-500/20 text-warning-400 text-xs rounded-full">
              {pendingTasks.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
            activeTab === 'history'
              ? "bg-accent-500/20 text-accent-400"
              : "text-gray-400 hover:text-white"
          )}
        >
          <FileText size={16} />
          审批记录
        </button>
      </div>

      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingTasks.length === 0 ? (
            <div className="glass-card rounded-xl p-12 text-center">
              <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
              <p className="text-white font-medium">暂无待审批任务</p>
              <p className="text-gray-400 text-sm mt-1">所有任务都已处理完毕</p>
            </div>
          ) : (
            pendingTasks.map((task) => (
              <div key={task.id} className="glass-card rounded-xl overflow-hidden">
                <div 
                  className="p-6 cursor-pointer hover:bg-white/5 transition-colors"
                  onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center">
                        <FileText size={24} className="text-accent-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{task.name}</h3>
                        <p className="text-sm text-gray-400">
                          创建者: {task.createdByName} · 瑞利数: {task.parameters.rayleighNumber.toExponential()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-400">提交时间</p>
                        <p className="text-white">{new Date(task.completedAt || task.updatedAt).toLocaleDateString()}</p>
                      </div>
                      <ChevronDown size={20} className={cn(
                        "text-gray-400 transition-transform",
                        expandedTask === task.id && "rotate-180"
                      )} />
                    </div>
                  </div>
                </div>

                {expandedTask === task.id && (
                  <div className="px-6 pb-6 border-t border-white/5 pt-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-white mb-4">数据完整性校验</h4>
                        <div className="space-y-3">
                          {[
                            { key: 'allTimeStepsPresent', label: '所有时间步完整' },
                            { key: 'fileChecksumsValid', label: '文件校验和有效' },
                            { key: 'stressDeviationWithinRange', label: '应力偏差在允许范围内' },
                            { key: 'energyConservationValid', label: '能量守恒验证通过' },
                          ].map((item) => (
                            <label 
                              key={item.key}
                              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 cursor-pointer hover:bg-white/10 transition-colors"
                            >
                              <input
                                type="checkbox"
                                checked={checks[item.key as keyof typeof checks]}
                                onChange={(e) => setChecks(prev => ({
                                  ...prev,
                                  [item.key]: e.target.checked
                                }))}
                                className="w-5 h-5 rounded border-gray-600 text-accent-500 focus:ring-accent-500"
                              />
                              <span className="text-gray-300">{item.label}</span>
                            </label>
                          ))}
                        </div>

                        <div className="mt-6">
                          <h4 className="font-medium text-white mb-3">审批意见</h4>
                          <textarea
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            placeholder="输入审批意见（可选）..."
                            rows={3}
                            className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 transition-all resize-none"
                          />
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-white mb-4">模拟结果摘要</h4>
                        <div className="p-4 rounded-xl bg-white/5 space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-400">总步数</span>
                            <span className="text-white font-mono">{task.totalSteps}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">计算耗时</span>
                            <span className="text-white">4.2 小时</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">网格调整次数</span>
                            <span className="text-white">4 次</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">最大应变率</span>
                            <span className="text-warning-400">0.52</span>
                          </div>
                        </div>

                        <div className="mt-6 flex gap-3">
                          <button
                            onClick={() => navigate(`/tasks/${task.id}/results`)}
                            className="flex-1 px-4 py-2.5 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors"
                          >
                            查看详情
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 mt-6 pt-4 border-t border-white/5">
                      <button className="flex items-center gap-2 px-6 py-2.5 bg-warning-500/20 text-warning-400 rounded-lg font-medium hover:bg-warning-500/30 transition-colors">
                        <XCircle size={18} />
                        驳回
                      </button>
                      <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                        <Check size={18} />
                        {user?.role === 'postdoc' ? '提交教授审核' : '审核通过'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="glass-card rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">任务名称</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">申请人</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">审批级别</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">状态</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">审批时间</th>
              </tr>
            </thead>
            <tbody>
              {completedTasks.filter(t => t.approvalStatus !== 'pending').map((task) => (
                <tr key={task.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-6 py-4">
                    <span className="text-white">{task.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-gray-500" />
                      <span className="text-gray-300">{task.createdByName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded">
                      教授审核
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "flex items-center gap-2",
                      task.approvalStatus === 'approved' ? "text-green-400" : "text-warning-400"
                    )}>
                      {task.approvalStatus === 'approved' ? (
                        <><CheckCircle size={16} /> 通过</>
                      ) : (
                        <><XCircle size={16} /> 驳回</>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">
                    {new Date(task.updatedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {completedTasks.filter(t => t.approvalStatus !== 'pending').length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    暂无审批记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
