import { cn } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const variants: Record<string, string> = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200',
    high: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'
  };

  const labels: Record<string, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High'
  };

  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${varians[priority] || variants.medium}`}>
      {labels[priority] || 'Medium'}
    </span>
  );
}