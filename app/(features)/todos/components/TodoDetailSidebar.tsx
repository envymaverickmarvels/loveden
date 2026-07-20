import { useTodoStore } from '@/store/todo-store';
import { Check } from 'lucide-react';
import { Trash2 } from 'lucide-react';
import { Edit } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { MoreHorizontal } from 'lucide-react';
import { X } from 'lucide-react';
import { SubtaskIndicator } from './SubtaskIndicator';
import { PriorityBadge } from './PriorityBadge';
import { StatusBadge } from './StatusBadge';

interface TodoDetailSidebarProps {
  todo: any; // ITodo from types
  isOpen: boolean;
  onClose: () => void;
  onSelect: (todoId: string) => void;
}

export default function TodoDetailSidebar({
  todo,
  isOpen,
  onClose,
  onSelect
}: TodoDetailSidebarProps) {
  const { toggleTodoStatus, updateTodo, deleteTodo } = useTodoStore();

  const handleToggleStatus = async () => {
    try {
      await toggleTodoStatus(todo._id || todo.id);
    } catch (error) {
      console.error('Failed to toggle todo status:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await deleteTodo(todo._id || todo.id);
        onClose();
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    }
  };

  const handleEditClick = () => {
    // This would typically open an edit modal
    // For now, we'll just close the sidebar
    onClose();
  };

  if (!isOpen || !todo) {
    return null;
  }

  return (
    <aside
      className={`flex-shrink-0 w-64 border-l border-gray-200 dark:border-gray-700
                 ${isOpen ? 'block' : 'hidden'}
                 bg-white dark:bg-gray-800`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Todo Details
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Todo Content */}
          <div className="space-y-4">
            {/* Title and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h2 className={`text-xl font-bold truncate
                       ${todo.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
                  {todo.title}
                </h2>
                {todo.description && (
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {todo.description}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2">
                {/* Edit Button */}
                <button
                  onClick={handleEditClick}
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900"
                  title="Edit todo"
                >
                  <Edit className="h-4 w-4" />
                </button>

                {/* More Options */}
                <button
                  className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900"
                  title="More options"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              {/* Priority Badge */}
              <PriorityBadge priority={todo.priority} />

              {/* Status Badge */}
              <StatusBadge status={todo.status} />

              {/* Due Date */}
              {todo.dueDate && (
                <span className="flex items-center gap-1">
                  <svg className="h-3 w-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                  </svg>
                  <time dateTime={new Date(todo.dueDate).toISOString()}>
                    {new Date(todo.dueDate).toLocaleDateString()}
                  </time>
                </span>
              )}

              {/* Tags */}
              {todo.tags && todo.tags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {todo.tags.map((tag: string, index: number) => (
                    <span
                      key={`${tag}-${index}`}
                      className="px-2 py-0.5 text-xs font-medium bg-gray-200 dark:bg-gray-700 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Subtask Indicator */}
              {todo.subtasks && todo.subtasks.length > 0 && (
                <SubtaskIndicator
                  completed={todo.subtasks.filter((t: any) => t.completed).length}
                  total={todo.subtasks.length}
                />
              )}
            </div>

            {/* Date Info */}
            <div className="border-t border-gray-200 pt-3 mt-3 text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z" />
                </svg>
                <span className="whitespace-nowrap">
                  Created: {new Date(todo.createdAt || todo.updatedAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Actions */}
        <div className="flex items-center justify-between p-4 pt-0 border-t border-gray-200 dark:border-gray-700">
          {/* Left Side - Status Toggle */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggleStatus}
              className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
            </span>
          </div>

          {/* Right Side - Delete Button */}
          <button
            onClick={handleDelete}
            className="text-sm text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1 rounded"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}