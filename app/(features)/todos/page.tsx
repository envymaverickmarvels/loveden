'use client';

import TodoList from '@/app/(features)/todos/components/TodoList';
import { useTodoStore } from '@/store/todo-store';
import { useUIStore } from '@/store/ui-store';
import { useEffect } from 'react';

export default function TodosPage() {
  const { fetchTodos } = useTodoStore();
  const { sidebarOpen, toggleSidebar, showAddTodoModal, openAddTodoModal, closeAddTodoModal } = useUIStore();

  // Fetch todos when the page loads
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return (
    <>
      <div className="flex-1 flex flex-col">
        {/* Header - Page Specific (Filters, Search) */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              My Todos
            </h1>
            <div className="relative w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414L4.707 10.586A1 1 0 014 10.414V10a2 2 0 100-4v-.414A1 1 0 012 7.586V8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search todos..."
                className="pl-10 pr-4 w-full text-sm text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </header>

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto">
          <TodoList />
        </div>
      </div>
    </>
  );
}