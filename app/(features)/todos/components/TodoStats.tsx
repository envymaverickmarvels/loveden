import { useTodoStore } from '@/store/todo-store';

export default function TodoStats() {
  const { filtereds, stats } = useTodoStore();

  return (
    <div className="space-y-4">
      {/* Total and Filtered Count */}
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>
          Showing {filtereds.length} of {stats.total} todos
        </span>
        <span className="flex items-center space-x-2">
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-200">
            {stats.completed} Completed
          </span>
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-200 text-gray-800 dark:bg-gray-700/20 dark:text-gray-200">
            {stats.pending} Pending
          </span>
        </span>
      </div>

      {/* Progress Bar */}
      {stats.total > 0 && (
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${stats.completionRate}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}