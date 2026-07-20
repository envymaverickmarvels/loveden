import { cn } from '@/lib/utils';

interface SubtaskIndicatorProps {
  completed: number;
  total: number;
}

export default function SubtaskIndicator({ completed, total }: SubtaskIndicatorProps) {
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-gray-600 dark:text-gray-400">
        {completed}/{total}
      </span>
      <div className="w-16 h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full bg-indigo-600 transition-all duration-300`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}