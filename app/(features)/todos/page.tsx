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
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={`w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
                         ${sidebarOpen ? '' : 'translate-x-[-100%]'}
                         transition-transform duration-300 ease-in-out
                         z-40`}>
        <div className="h-full flex flex-col p-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Todo App
            </h2>
            <button
              onClick={() => toggleSidebar()}
              className="p-2 rounded-hover text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              {/* Menu icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Navigation would go here in a full app */}
          <nav className="mt-6 space-y-2 flex-1">
            {/* Nav items */}
          </nav>

          {/* Add Todo Button */}
          <div className="mt-6">
            <button
              onClick={() => {
                openAddTodoModal();
              }}
              className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <span className="mr-2">
                {/* Plus icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
              </span>
              <span>Add Todo</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              My Todos
            </h1>
            <div className="flex items-center space-x-4">
              {/* Filter button */}
              <button
                className="p-2 rounded-hover text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {/* Filter icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2 3a1 1 0 011-1h2.586l1.293-1.293a1 1 0 111.414 1.414L5 6.414V9a1 1 0 01-1 1H3a1 1 0 01-1-1V3z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M13 11a1 1 0 011-1v-2a1 1 0 012 0v2a1 1 0 01-1 1h-2V9a1 1 0 011-1h.586l1.293 1.293a1 1 0 01-1.414 1.414L14 10.414v2.586a1 1 0 01-1.172.828l-.293.293a1 1 0 01-1.293-.828l-.293-.293V12a1 1 0 01-1-1h-2z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Search */}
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
          </div>
        </header>

        {/* Todo List */}
        <div className="flex-1 overflow-y-auto p-6">
          <TodoList />
        </div>
      </main>
    </div>
  );
}