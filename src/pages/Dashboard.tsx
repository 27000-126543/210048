import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { 
  PlayCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  TrendingUp, 
  Zap,
  Activity,
  ArrowUpRight
} from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import { StatusBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const { tasks, dailyStats, user, alerts } = useStore();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const statusCounts = {
    running: tasks.filter(t => t.status === 'convection_iteration' || t.status === 'mesh_generation' || t.status === 'initialization').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending_submission').length,
    error: tasks.filter(t => t.status === 'error').length,
  };

  const todayStats = dailyStats[dailyStats.length - 1];
  const unreadAlerts = alerts.filter(a => !a.acknowledged).length;

  const completionRateChart = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26, 34, 51, 0.95)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: '#e2e8f0' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: dailyStats.map(s => s.date.slice(5)),
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
    },
    yAxis: {
      type: 'value',
      name: '任务数',
      nameTextStyle: { color: '#94a3b8' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [
      {
        name: '完成任务',
        type: 'line',
        smooth: true,
        data: dailyStats.map(s => s.tasksCompleted),
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 212, 170, 0.3)' },
              { offset: 1, color: 'rgba(0, 212, 170, 0)' }
            ]
          }
        },
        lineStyle: { color: '#00d4aa', width: 2 },
        itemStyle: { color: '#00d4aa' },
      },
      {
        name: '失败任务',
        type: 'line',
        smooth: true,
        data: dailyStats.map(s => s.tasksFailed),
        lineStyle: { color: '#ff6b35', width: 2, type: 'dashed' },
        itemStyle: { color: '#ff6b35' },
      }
    ]
  };

  const stressDistributionChart = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26, 34, 51, 0.95)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: '#e2e8f0' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['0-0.1', '0.1-0.2', '0.2-0.3', '0.3-0.4', '0.4-0.5', '>0.5'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      name: '频率',
      nameTextStyle: { color: '#94a3b8' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [{
      type: 'bar',
      data: todayStats?.stressDeviationDistribution.map(v => v * 100) || [10, 20, 30, 25, 10, 5],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#4289ce' },
            { offset: 1, color: '#1e3a5f' }
          ]
        },
        borderRadius: [4, 4, 0, 0],
      },
    }]
  };

  const statCards = [
    { label: '运行中', value: statusCounts.running, icon: PlayCircle, color: 'text-accent-400', bg: 'bg-accent-500/20', change: '+2' },
    { label: '已完成', value: statusCounts.completed, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/20', change: '+1' },
    { label: '待提交', value: statusCounts.pending, icon: Clock, color: 'text-gray-400', bg: 'bg-gray-500/20', change: '0' },
    { label: '异常', value: statusCounts.error, icon: AlertTriangle, color: 'text-warning-400', bg: 'bg-warning-500/20', change: '0' },
  ];

  const recentTasks = tasks.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">欢迎回来，{user?.name}</h1>
          <p className="text-gray-400 mt-1">这是您课题组的模拟任务概览</p>
        </div>
        <div className="flex items-center gap-3">
          {unreadAlerts > 0 && (
            <button 
              onClick={() => navigate('/alerts')}
              className="flex items-center gap-2 px-4 py-2 bg-warning-500/20 text-warning-400 rounded-lg border border-warning-500/30 hover:bg-warning-500/30 transition-colors"
            >
              <AlertTriangle size={18} />
              <span className="text-sm font-medium">{unreadAlerts} 条预警</span>
            </button>
          )}
          <button 
            onClick={() => navigate('/tasks/new')}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg shadow-accent-500/25"
          >
            <Zap size={18} />
            新建模拟
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <div key={i} className="glass-card glass-card-hover rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm">{card.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{card.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${card.bg}`}>
                <card.icon size={24} className={card.color} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <ArrowUpRight size={14} className="text-accent-400 mr-1" />
              <span className="text-accent-400">{card.change}</span>
              <span className="text-gray-500 ml-1">较昨日</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">任务趋势</h3>
              <p className="text-gray-400 text-sm">近7天任务完成情况</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-accent-500" />
                <span className="text-gray-400">完成</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-warning-500" />
                <span className="text-gray-400">失败</span>
              </span>
            </div>
          </div>
          {mounted && (
            <ReactECharts 
              option={completionRateChart} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">应力偏差分布</h3>
              <p className="text-gray-400 text-sm">今日统计</p>
            </div>
            <Activity size={20} className="text-primary-400" />
          </div>
          {mounted && (
            <ReactECharts 
              option={stressDistributionChart} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">最近任务</h3>
            <button 
              onClick={() => navigate('/tasks')}
              className="text-sm text-accent-400 hover:text-accent-300 transition-colors"
            >
              查看全部 →
            </button>
          </div>
          <div className="space-y-4">
            {recentTasks.map((task) => (
              <div 
                key={task.id}
                onClick={() => navigate(`/tasks/${task.id}`)}
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center">
                    <Activity size={22} className="text-accent-400" />
                  </div>
                  <div>
                    <p className="font-medium text-white">{task.name}</p>
                    <p className="text-sm text-gray-400">
                      瑞利数: {task.parameters.rayleighNumber.toExponential()} | 粘性比: {task.parameters.viscosityRatio}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-400">进度</p>
                    <p className="font-semibold text-white">{task.progress}%</p>
                  </div>
                  <StatusBadge status={task.status} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">今日概览</h3>
            <TrendingUp size={20} className="text-accent-400" />
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">完成率</span>
                <span className="text-accent-400 font-semibold">{Math.round((todayStats?.tasksCompleted / (todayStats?.tasksCompleted + todayStats?.tasksFailed || 1)) * 100)}%</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent-500 to-primary-500 rounded-full transition-all"
                  style={{ width: `${Math.round((todayStats?.tasksCompleted / (todayStats?.tasksCompleted + todayStats?.tasksFailed || 1)) * 100)}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">平均耗时</span>
                <span className="text-white font-semibold">{todayStats?.averageDuration.toFixed(1)} 小时</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gray-500" />
                <span className="text-xs text-gray-500">基于今日 {todayStats?.tasksCompleted} 个任务</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">系统负载</span>
                <span className="text-white font-semibold">67%</span>
              </div>
              <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary-500 to-blue-500 rounded-full" style={{ width: '67%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
