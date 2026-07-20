import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'pending' | 'completed';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
  };

  const labels: Record<string, string> = {
    pending: 'Pending',
    completed: 'Completed'
  };

  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${variants[status]}`}>
      {labels[status]}
    </span>
  );
}