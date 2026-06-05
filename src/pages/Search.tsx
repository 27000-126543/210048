import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Search as SearchIcon, Filter, Download, Calendar, SlidersHorizontal, ChevronDown, FileText } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Search() {
  const { tasks } = useStore();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    rayleighMin: '',
    rayleighMax: '',
    viscosityMin: '',
    viscosityMax: '',
    status: 'all',
  });

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filters.status === 'all' || task.status === filters.status;
    
    const ra = task.parameters.rayleighNumber;
    const matchesRa = (!filters.rayleighMin || ra >= parseFloat(filters.rayleighMin)) &&
      (!filters.rayleighMax || ra <= parseFloat(filters.rayleighMax));
    
    const visc = task.parameters.viscosityRatio;
    const matchesVisc = (!filters.viscosityMin || visc >= parseFloat(filters.viscosityMin)) &&
      (!filters.viscosityMax || visc <= parseFloat(filters.viscosityMax));
    
    const taskDate = new Date(task.createdAt);
    const matchesDateFrom = !filters.dateFrom || taskDate >= new Date(filters.dateFrom);
    const matchesDateTo = !filters.dateTo || taskDate <= new Date(filters.dateTo);
    
    return matchesSearch && matchesStatus && matchesRa && matchesVisc && matchesDateFrom && matchesDateTo;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">历史检索</h1>
        <p className="text-gray-400 mt-1">多条件搜索和导出模拟结果</p>
      </div>

      <div className="glass-card rounded-xl p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="搜索任务名称、描述..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-2 px-4 py-3 rounded-xl border transition-all",
              showFilters 
                ? "bg-accent-500/20 border-accent-500/30 text-accent-400" 
                : "bg-dark-700/50 border-white/10 text-white hover:bg-dark-700"
            )}
          >
            <SlidersHorizontal size={18} />
            高级筛选
            <ChevronDown size={16} className={cn("transition-transform", showFilters && "rotate-180")} />
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
            <Download size={18} />
            导出结果
          </button>
        </div>

        {showFilters && (
          <div className="mt-6 pt-6 border-t border-white/10">
            <h4 className="font-medium text-white mb-4">筛选条件</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">开始日期</label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">结束日期</label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">瑞利数 (最小值)</label>
                <input
                  type="number"
                  placeholder="1e4"
                  value={filters.rayleighMin}
                  onChange={(e) => setFilters(prev => ({ ...prev, rayleighMin: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">瑞利数 (最大值)</label>
                <input
                  type="number"
                  placeholder="1e8"
                  value={filters.rayleighMax}
                  onChange={(e) => setFilters(prev => ({ ...prev, rayleighMax: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">粘性比 (最小值)</label>
                <input
                  type="number"
                  placeholder="1"
                  value={filters.viscosityMin}
                  onChange={(e) => setFilters(prev => ({ ...prev, viscosityMin: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">粘性比 (最大值)</label>
                <input
                  type="number"
                  placeholder="1000"
                  value={filters.viscosityMax}
                  onChange={(e) => setFilters(prev => ({ ...prev, viscosityMax: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">任务状态</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-dark-700/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-accent-500/50"
                >
                  <option value="all">全部状态</option>
                  <option value="completed">已完成</option>
                  <option value="convection_iteration">计算中</option>
                  <option value="error">异常</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-gray-400">
          找到 <span className="text-white font-medium">{filteredTasks.length}</span> 个结果
        </p>
      </div>

      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div 
            key={task.id}
            className="glass-card rounded-xl p-5 hover:border-accent-500/20 transition-all cursor-pointer"
            onClick={() => navigate(`/tasks/${task.id}`)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center">
                    <FileText size={20} className="text-accent-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{task.name}</h3>
                    <p className="text-sm text-gray-400">{task.description}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-gray-500" />
                    <span className="text-gray-400">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="text-gray-400">
                    瑞利数: <span className="text-white font-mono">{task.parameters.rayleighNumber.toExponential()}</span>
                  </div>
                  <div className="text-gray-400">
                    粘性比: <span className="text-white font-mono">{task.parameters.viscosityRatio}</span>
                  </div>
                  <div className="text-gray-400">
                    创建者: <span className="text-white">{task.createdByName}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 ml-6">
                <StatusBadge status={task.status} />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="p-2 rounded-lg text-gray-400 hover:text-accent-400 hover:bg-accent-500/10 transition-colors"
                >
                  <Download size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
        
        {filteredTasks.length === 0 && (
          <div className="glass-card rounded-xl p-12 text-center">
            <SearchIcon size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-white font-medium">未找到匹配的任务</p>
            <p className="text-gray-400 text-sm mt-1">请尝试调整搜索条件</p>
          </div>
        )}
      </div>
    </div>
  );
}
