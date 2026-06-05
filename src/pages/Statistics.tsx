import { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { 
  TrendingUp, 
  Clock, 
  BarChart3, 
  Target, 
  Zap,
  Calendar,
  Download,
  RefreshCw
} from 'lucide-react';
import ReactECharts from 'echarts-for-react';

export function Statistics() {
  const { tasks, dailyStats } = useStore();
  const [mounted, setMounted] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');

  useEffect(() => {
    setMounted(true);
  }, []);

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const failedTasks = tasks.filter(t => t.status === 'error');
  const totalTasks = tasks.length;
  const successRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;
  const avgDuration = dailyStats.reduce((sum, s) => sum + s.averageDuration, 0) / dailyStats.length;

  const rayleighNumbers = completedTasks.map(t => t.parameters.rayleighNumber);
  const viscosityRatios = completedTasks.map(t => t.parameters.viscosityRatio);

  const rayleighDistribution = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26, 34, 51, 0.95)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: '#e2e8f0' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['<1e5', '1e5-5e5', '5e5-1e6', '1e6-5e6', '>5e6'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      name: '任务数',
      nameTextStyle: { color: '#94a3b8' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [{
      type: 'bar',
      data: [2, 8, 15, 12, 5],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#00d4aa' },
            { offset: 1, color: '#1e5f4f' }
          ]
        },
        borderRadius: [6, 6, 0, 0],
      },
      barWidth: '50%',
    }]
  };

  const viscosityDistribution = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26, 34, 51, 0.95)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: '#e2e8f0' },
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['<50', '50-100', '100-200', '200-500', '>500'],
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      name: '任务数',
      nameTextStyle: { color: '#94a3b8' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [{
      type: 'bar',
      data: [5, 12, 18, 10, 3],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#4289ce' },
            { offset: 1, color: '#1e3a5f' }
          ]
        },
        borderRadius: [6, 6, 0, 0],
      },
      barWidth: '50%',
    }]
  };

  const durationTrend = {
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
      name: '小时',
      nameTextStyle: { color: '#94a3b8' },
      axisLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
      axisLabel: { color: '#94a3b8' },
      splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
    },
    series: [{
      name: '平均耗时',
      type: 'line',
      smooth: true,
      data: dailyStats.map(s => s.averageDuration),
      areaStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(138, 109, 255, 0.3)' },
            { offset: 1, color: 'rgba(138, 109, 255, 0)' }
          ]
        }
      },
      lineStyle: { color: '#8a6dff', width: 2 },
      itemStyle: { color: '#8a6dff' },
    }]
  };

  const stressHeatmap = {
    tooltip: {
      position: 'top',
      backgroundColor: 'rgba(26, 34, 51, 0.95)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      textStyle: { color: '#e2e8f0' },
    },
    grid: { left: '15%', right: '10%', top: '10%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['0-0.1', '0.1-0.2', '0.2-0.3', '0.3-0.4', '0.4-0.5', '>0.5'],
      splitArea: { show: true },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    yAxis: {
      type: 'category',
      data: dailyStats.map(s => s.date.slice(5)),
      splitArea: { show: true },
      axisLabel: { color: '#94a3b8', fontSize: 11 },
    },
    visualMap: {
      min: 0,
      max: 40,
      calculable: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '0%',
      textStyle: { color: '#94a3b8' },
      inRange: {
        color: ['#1e3a5f', '#2d5a8a', '#3d7ab5', '#4a9ad4', '#00d4aa']
      }
    },
    series: [{
      type: 'heatmap',
      data: dailyStats.flatMap((s, i) => 
        s.stressDeviationDistribution.map((v, j) => [j, i, Math.round(v * 100)])
      ),
      label: {
        show: true,
        color: '#fff',
        fontSize: 10,
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(0, 212, 170, 0.5)'
        }
      }
    }]
  };

  const statCards = [
    { label: '总任务数', value: totalTasks, icon: BarChart3, color: 'text-accent-400', bg: 'bg-accent-500/20' },
    { label: '成功率', value: `${successRate}%`, icon: Target, color: 'text-green-400', bg: 'bg-green-500/20' },
    { label: '平均耗时', value: `${avgDuration.toFixed(1)}h`, icon: Clock, color: 'text-primary-400', bg: 'bg-primary-500/20' },
    { label: '失败任务', value: failedTasks.length, icon: Zap, color: 'text-warning-400', bg: 'bg-warning-500/20' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">性能看板</h1>
          <p className="text-gray-400 mt-1">课题组模拟任务统计与性能分析</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 p-1 bg-dark-700 rounded-lg">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  timeRange === range
                    ? 'bg-accent-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {range === '7d' ? '7天' : range === '30d' ? '30天' : '90天'}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 transition-colors">
            <RefreshCw size={18} />
            刷新
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent-500/20 text-accent-400 rounded-lg border border-accent-500/30 hover:bg-accent-500/30 transition-colors">
            <Download size={18} />
            导出报告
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
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">平均耗时趋势</h3>
              <p className="text-gray-400 text-sm">任务完成平均时长变化</p>
            </div>
            <TrendingUp size={20} className="text-purple-400" />
          </div>
          {mounted && (
            <ReactECharts 
              option={durationTrend} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">应力偏差热力图</h3>
              <p className="text-gray-400 text-sm">每日应力偏差分布频率</p>
            </div>
            <Calendar size={20} className="text-accent-400" />
          </div>
          {mounted && (
            <ReactECharts 
              option={stressHeatmap} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">瑞利数分布</h3>
              <p className="text-gray-400 text-sm">已完成任务的瑞利数区间分布</p>
            </div>
            <BarChart3 size={20} className="text-accent-400" />
          </div>
          {mounted && (
            <ReactECharts 
              option={rayleighDistribution} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>

        <div className="glass-card rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">粘性比分布</h3>
              <p className="text-gray-400 text-sm">已完成任务的粘性比区间分布</p>
            </div>
            <BarChart3 size={20} className="text-primary-400" />
          </div>
          {mounted && (
            <ReactECharts 
              option={viscosityDistribution} 
              style={{ height: '280px' }}
              theme="dark"
            />
          )}
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">性能指标详情</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">日期</th>
                <th className="text-center py-3 px-4 text-gray-400 text-sm font-medium">完成任务</th>
                <th className="text-center py-3 px-4 text-gray-400 text-sm font-medium">失败任务</th>
                <th className="text-center py-3 px-4 text-gray-400 text-sm font-medium">完成率</th>
                <th className="text-center py-3 px-4 text-gray-400 text-sm font-medium">平均耗时</th>
                <th className="text-center py-3 px-4 text-gray-400 text-sm font-medium">主应力偏差</th>
              </tr>
            </thead>
            <tbody>
              {dailyStats.slice().reverse().map((stat, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 text-white">{stat.date}</td>
                  <td className="py-3 px-4 text-center text-green-400">{stat.tasksCompleted}</td>
                  <td className="py-3 px-4 text-center text-warning-400">{stat.tasksFailed}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-accent-400">
                      {Math.round((stat.tasksCompleted / (stat.tasksCompleted + stat.tasksFailed)) * 100)}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-white">{stat.averageDuration.toFixed(1)}h</td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-accent-500" />
                      <span className="text-gray-300">
                        {((stat.stressDeviationDistribution.indexOf(Math.max(...stat.stressDeviationDistribution)) + 1) * 0.1).toFixed(2)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
