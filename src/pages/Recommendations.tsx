import { useStore } from '../store/useStore';
import { Sparkles, TrendingUp, Target, Database, ChevronRight, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useState } from 'react';

export function Recommendations() {
  const { recommendations } = useStore();
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down' | null>>({});

  const parameterLabels: Record<string, string> = {
    rayleighNumber: '瑞利数 (Ra)',
    viscosityRatio: '粘性比',
    rockFailureThreshold: '岩石破裂阈值',
    timeStep: '时间步长',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">智能推荐</h1>
        <p className="text-gray-400 mt-1">基于历史模拟数据的参数推荐</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center">
              <Database size={20} className="text-accent-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">156</p>
              <p className="text-sm text-gray-400">历史模拟数据</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
              <Target size={20} className="text-primary-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">87%</p>
              <p className="text-sm text-gray-400">推荐准确率</p>
            </div>
          </div>
        </div>
        <div className="glass-card rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
              <TrendingUp size={20} className="text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">32%</p>
              <p className="text-sm text-gray-400">计算效率提升</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500/30 to-primary-500/30 flex items-center justify-center">
              <Sparkles size={20} className="text-accent-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">参数推荐</h3>
              <p className="text-sm text-gray-400">基于您课题组的历史模拟数据生成</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div 
              key={rec.id}
              className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-accent-500/30 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h4 className="font-medium text-white text-lg">
                      {parameterLabels[rec.parameter] || rec.parameter}
                    </h4>
                    <span className="px-2 py-1 bg-accent-500/20 text-accent-400 text-xs rounded-full">
                      {Math.round(rec.confidence * 100)}% 置信度
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-3">
                    <div className="px-4 py-2 bg-dark-700 rounded-lg">
                      <span className="text-gray-400 text-sm">推荐范围: </span>
                      <span className="text-white font-mono">
                        {rec.suggestedRange.min.toExponential(2)} - {rec.suggestedRange.max.toExponential(2)}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      基于 <span className="text-white font-medium">{rec.historicalDataCount}</span> 条历史数据
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm max-w-2xl">
                    {rec.reasoning}
                  </p>
                </div>

                <div className="flex flex-col gap-2 ml-6">
                  <button 
                    onClick={() => setFeedback(prev => ({ ...prev, [rec.id]: prev[rec.id] === 'up' ? null : 'up' }))}
                    className={`p-2 rounded-lg transition-colors ${
                      feedback[rec.id] === 'up' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <ThumbsUp size={18} />
                  </button>
                  <button 
                    onClick={() => setFeedback(prev => ({ ...prev, [rec.id]: prev[rec.id] === 'down' ? null : 'down' }))}
                    className={`p-2 rounded-lg transition-colors ${
                      feedback[rec.id] === 'down' 
                        ? 'bg-red-500/20 text-red-400' 
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <ThumbsDown size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end">
                <button className="flex items-center gap-2 px-4 py-2 bg-accent-500/20 text-accent-400 rounded-lg text-sm hover:bg-accent-500/30 transition-colors">
                  应用此推荐
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card rounded-xl p-6">
        <h3 className="font-semibold text-white mb-4">参数扫描建议</h3>
        <p className="text-gray-400 mb-6">
          基于当前研究方向，系统建议进行以下参数扫描
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: '瑞利数扫描', range: '1e5 - 1e7', steps: 12, desc: '研究对流模式随Ra的变化' },
            { title: '粘性比扫描', range: '10 - 1000', steps: 8, desc: '分析粘度分层的影响' },
            { title: '边界条件扫描', range: '0.1 - 1.0', steps: 10, desc: '热通量对对流的影响' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="font-medium text-white mb-2">{item.title}</h4>
              <div className="flex items-center gap-4 mb-2 text-sm">
                <span className="text-accent-400 font-mono">{item.range}</span>
                <span className="text-gray-500">|</span>
                <span className="text-gray-400">{item.steps} 个采样点</span>
              </div>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
