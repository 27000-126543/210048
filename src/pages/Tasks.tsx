import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Search, Filter, Plus, MoreVertical, Play, Trash2, Eye, ChevronDown } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { SimulationStatus } from '../../shared/types';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Tasks() {
  const { tasks } = useStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<SimulationStatus | 'all'>('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusOptions: { value: SimulationStatus | 'all'; label: string }[] = [
    { value: 'all', label: '全部状态' },
    { value: 'pending_submission', label: '待提交' },
    { value: 'mesh_generation', label: '网格生成' },
    { value: 'initialization', label: '初始化' },
    { value: 'convection_iteration', label: '对流迭代' },
    { value: 'completed', label: '已完成' },
    { value: 'error', label: '异常' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">模拟任务</h1>
          <p className="text-gray-400 mt-1">管理您课题组的所有模拟任务</p>
        </div>
        <button
          onClick={() => navigate('/tasks/new')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-accent-500/25"
        >
          <Plus size={18} />
          新建模拟
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索任务名称或描述..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
          />
        </div>
        <div className="relative">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center gap-2 px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white hover:bg-dark-700 transition-colors"
          >
            <Filter size={18} />
            <span>{statusOptions.find(s => s.value === statusFilter)?.label}</span>
            <ChevronDown size={16} />
          </button>
          {showFilterMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 glass-card rounded-xl overflow-hidden z-10">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setStatusFilter(option.value);
                    setShowFilterMenu(false);
                  }}
                  className={cn(
                    "w-full px-4 py-2.5 text-left text-sm hover:bg-white/5 transition-colors",
                    statusFilter === option.value ? "text-accent-400" : "text-gray-300"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">任务名称</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">参数</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">状态</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">进度</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">创建者</th>
                <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-white">{task.name}</p>
                      <p className="text-sm text-gray-400 truncate max-w-xs">
                        {task.description}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <span className="text-gray-400">Ra: </span>
                      <span className="text-white font-mono">
                        {task.parameters.rayleighNumber.toExponential()}
                      </span>
                      <br />
                      <span className="text-gray-400">粘性比: </span>
                      <span className="text-white font-mono">
                        {task.parameters.viscosityRatio}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full transition-all"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-400">{task.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-white">{task.createdByName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/tasks/${task.id}`)}
                        className="p-2 rounded-lg text-gray-400 hover:text-accent-400 hover:bg-accent-500/10 transition-colors"
                        title="查看详情"
                      >
                        <Eye size={18} />
                      </button>
                      {task.status === 'pending_submission' && (
                        <button
                          className="p-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-colors"
                          title="提交任务"
                        >
                          <Play size={18} />
                        </button>
                      )}
                      <button className="p-2 rounded-lg text-gray-400 hover:text-warning-400 hover:bg-warning-500/10 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">没有找到匹配的任务</p>
          </div>
        )}
      </div>
    </div>
  );
}
