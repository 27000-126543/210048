import { SimulationStatus } from '../../shared/types';
import { cn } from '../lib/utils';

interface StatusBadgeProps {
  status: SimulationStatus;
  size?: 'sm' | 'md';
}

const statusConfig: Record<SimulationStatus, { label: string; className: string; dotClass: string }> = {
  pending_submission: {
    label: '待提交',
    className: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    dotClass: 'bg-gray-400',
  },
  mesh_generation: {
    label: '网格生成',
    className: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    dotClass: 'bg-blue-400',
  },
  initialization: {
    label: '初始化',
    className: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    dotClass: 'bg-purple-400',
  },
  convection_iteration: {
    label: '对流迭代',
    className: 'bg-accent-500/20 text-accent-400 border-accent-500/30',
    dotClass: 'bg-accent-400',
  },
  completed: {
    label: '已完成',
    className: 'bg-green-500/20 text-green-300 border-green-500/30',
    dotClass: 'bg-green-400',
  },
  error: {
    label: '异常',
    className: 'bg-warning-500/20 text-warning-300 border-warning-500/30',
    dotClass: 'bg-warning-400',
  },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-medium",
      size === 'sm' ? "text-xs" : "text-sm",
      config.className
    )}>
      <span className={cn(
        "w-2 h-2 rounded-full",
        status === 'convection_iteration' && "animate-pulse",
        config.dotClass
      )} />
      {config.label}
    </span>
  );
}
