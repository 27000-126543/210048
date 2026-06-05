import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, FileText, Thermometer, Settings2, Sparkles, ArrowRight, Info } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

const formSchema = z.object({
  name: z.string().min(1, '任务名称不能为空'),
  description: z.string().optional(),
  rayleighNumber: z.number().min(1e4, '瑞利数必须大于10000'),
  viscosityRatio: z.number().min(1, '粘性比必须大于0'),
  timeStep: z.number().min(0.0001, '时间步长必须大于0'),
  totalSteps: z.number().int().min(100, '总步数必须大于100'),
  rockFailureThreshold: z.number().min(0).max(1),
  meshRefinementStrategy: z.enum(['adaptive', 'fixed']),
  outputFrequency: z.number().int().min(1),
});

type FormData = z.infer<typeof formSchema>;

interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

export function NewSimulation() {
  const { addTask, recommendations } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'files' | 'parameters'>('files');
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile | null>>({
    viscosityStructure: null,
    thermalBoundary: null,
    initialTemperature: null,
  });

  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rayleighNumber: 1e6,
      viscosityRatio: 100,
      timeStep: 0.01,
      totalSteps: 1000,
      rockFailureThreshold: 0.5,
      meshRefinementStrategy: 'adaptive',
      outputFrequency: 10,
    },
  });

  const watchAll = watch();

  const handleFileUpload = (fileType: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFiles(prev => ({
        ...prev,
        [fileType]: {
          name: file.name,
          size: file.size,
          type: file.type,
        },
      }));
    }
  };

  const triggerFileInput = (fileType: string) => {
    document.getElementById(`file-${fileType}`)?.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const fileConfigs = [
    {
      key: 'viscosityStructure',
      label: '地幔粘性结构',
      icon: FileText,
      description: '上传地幔粘滞性剖面数据文件',
      accepted: '.h5, .dat, .nc',
    },
    {
      key: 'thermalBoundary',
      label: '热边界条件',
      icon: Thermometer,
      description: '上下边界热流或温度条件',
      accepted: '.dat, .txt, .nc',
    },
    {
      key: 'initialTemperature',
      label: '初始温度场',
      icon: Settings2,
      description: '三维初始温度分布数据',
      accepted: '.h5, .nc, .vtk',
    },
  ];

  const onSubmit = (data: FormData) => {
    const newTask = {
      id: `task-${Date.now()}`,
      name: data.name,
      description: data.description,
      status: 'pending_submission',
      teamId: 'team-1',
      teamName: '地球动力学研究组',
      createdBy: 'user-1',
      createdByName: '张伟',
      parameters: {
        rayleighNumber: data.rayleighNumber,
        viscosityRatio: data.viscosityRatio,
        timeStep: data.timeStep,
        totalSteps: data.totalSteps,
        rockFailureThreshold: data.rockFailureThreshold,
        meshRefinementStrategy: data.meshRefinementStrategy,
        outputFrequency: data.outputFrequency,
      },
      fileIds: {
        viscosityStructure: 'file-visc-new',
        thermalBoundary: 'file-therm-new',
        initialTemperature: 'file-temp-new',
      },
      fileNames: {
        viscosityStructure: uploadedFiles.viscosityStructure?.name || '',
        thermalBoundary: uploadedFiles.thermalBoundary?.name || '',
        initialTemperature: uploadedFiles.initialTemperature?.name || '',
      },
      progress: 0,
      totalSteps: data.totalSteps,
      approvalStatus: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    addTask(newTask as any);
    navigate('/tasks');
  };

  const allFilesUploaded = Object.values(uploadedFiles).every(f => f !== null);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">新建模拟</h1>
        <p className="text-gray-400 mt-1">配置您的地幔对流模拟任务</p>
      </div>

      <div className="flex items-center gap-4 mb-6">
        {['files', 'parameters'].map((tab, index) => (
          <div key={tab} className="flex items-center">
            <button
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                activeTab === tab
                  ? "bg-accent-500/20 text-accent-400 border border-accent-500/30"
                  : "text-gray-400 hover:text-white"
              )}
            >
              <span className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                activeTab === tab ? "bg-accent-500/30" : "bg-dark-600"
              )}>
                {index + 1}
              </span>
              <span className="font-medium">
                {tab === 'files' ? '上传文件' : '参数配置'}
              </span>
            </button>
            {index === 0 && <ArrowRight size={20} className="text-gray-600 mx-2" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {activeTab === 'files' && (
          <div className="glass-card rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white mb-4">上传输入文件</h2>
          <div className="grid gap-4">
            {fileConfigs.map((config) => (
              <div key={config.key} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <input
                  type="file"
                  id={`file-${config.key}`}
                  className="hidden"
                  onChange={handleFileUpload(config.key)}
                  accept={config.accepted}
                />
                {uploadedFiles[config.key] ? (
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center">
                        <FileText size={20} className="text-accent-400" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{uploadedFiles[config.key]?.name}</p>
                        <p className="text-sm text-gray-400">
                          {formatFileSize(uploadedFiles[config.key]?.size || 0)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerFileInput(config.key)}
                      className="text-sm text-accent-400 hover:text-accent-300"
                    >
                      重新上传
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerFileInput(config.key)}
                    className="w-full p-6 rounded-lg border-2 border-dashed border-white/10 hover:border-accent-500/30 hover:bg-accent-500/5 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center">
                        <Upload size={24} className="text-gray-400" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-white">{config.label}</p>
                        <p className="text-sm text-gray-400">{config.description}</p>
                        <p className="text-xs text-gray-500 mt-1">支持格式: {config.accepted}</p>
                      </div>
                    </div>
                  </button>
                )}
              </div>
            ))}
          </div>

          {recommendations.length > 0 && (
            <div className="mt-6 p-4 rounded-xl bg-accent-500/10 border border-accent-500/20">
              <div className="flex items-start gap-3">
                <Sparkles size={20} className="text-accent-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-accent-400">智能推荐</p>
                  <p className="text-sm text-gray-300">
                    基于历史模拟数据，推荐最佳实践
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end mt-6">
            <button
              type="button"
              onClick={() => setActiveTab('parameters')}
              disabled={!allFilesUploaded}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
                allFilesUploaded
                  ? "bg-gradient-to-r from-accent-500 to-primary-500 text-white hover:opacity-90"
                  : "bg-dark-700 text-gray-400 cursor-not-allowed"
              )}
            >
              下一步：参数配置
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        )}

        {activeTab === 'parameters' && (
          <div className="glass-card rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">模拟参数配置</h2>
              <button
                type="button"
                onClick={() => setActiveTab('files')}
                className="text-sm text-gray-400 hover:text-white"
              >
                ← 返回文件上传
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  任务名称 *
                </label>
                <input
                  type="text"
                  {...register('name')}
                  placeholder="例如：上地幔对流模拟"
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
                />
                {errors.name && (
                  <p className="text-warning-400 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  任务描述
                </label>
                <textarea
                  {...register('description')}
                  placeholder="简要描述模拟目的..."
                  rows={2}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  瑞利数 (Rayleigh Number) *
                </label>
                <input
                  type="number"
                  step="1e4"
                  {...register('rayleighNumber', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
                <div className="flex items-center gap-2 mt-1">
                  <Info size={14} className="text-gray-500" />
                  <span className="text-xs text-gray-500">
                    推荐: 1e4 - 1e7
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  粘性比 (Viscosity Ratio) *
                </label>
                <input
                  type="number"
                  {...register('viscosityRatio', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  时间步长 *
                </label>
                <input
                  type="number"
                  step="0.001"
                  {...register('timeStep', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  总步数 *
                </label>
                <input
                  type="number"
                  {...register('totalSteps', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  岩石破裂阈值 *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  {...register('rockFailureThreshold', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
                <div className="h-2 bg-dark-700 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full"
                    style={{ width: `${watchAll.rockFailureThreshold * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  输出频率 *
                </label>
                <input
                  type="number"
                  {...register('outputFrequency', { valueAsNumber: true })}
                  className="w-full px-4 py-3 bg-dark-700/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  网格加密策略
                </label>
                <div className="flex gap-4">
                  {(['adaptive', 'fixed'] as const).map((strategy) => (
                    <label
                      key={strategy}
                      className={cn(
                        "flex-1 p-4 rounded-xl border cursor-pointer transition-all",
                        watchAll.meshRefinementStrategy === strategy
                          ? "bg-accent-500/10 border-accent-500/30"
                          : "bg-dark-700/50 border-white/10 hover:border-white/20"
                      )}
                    >
                      <input
                        type="radio"
                        value={strategy}
                        {...register('meshRefinementStrategy')}
                        className="hidden"
                      />
                      <p className="font-medium text-white">
                        {strategy === 'adaptive' ? '自适应加密' : '固定网格'}
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        {strategy === 'adaptive'
                          ? '根据应变率动态调整网格密度'
                          : '使用固定分辨率网格'}
                      </p>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
              <button
                type="button"
                onClick={() => setActiveTab('files')}
                className="px-6 py-3 rounded-xl font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                上一步
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent-500 to-primary-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity shadow-lg shadow-accent-500/25"
              >
                创建任务
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
