import { useUIStore } from '@/store/ui-store'
import { usePathname } from 'next/navigation'

export default function Header() {
  const { showAddTodoModal, openAddTodoModal, sidebarOpen, toggleSidebar } = useUIStore()
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="flex items-center space-x-3">
        <span className="text-xl font-bold text-gray-900 dark:text-gray-100">Todo App</span>
      </div>
      <div className="flex items-center space-x-3">
        {/* Toggle Sidebar Button */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Add Todo Button (only show on todos page) */}
        {pathname.startsWith('/todos') && (
          <button
            onClick={openAddTodoModal}
            className="px-3 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded"
          >
            Add Todo
          </button>
        )}
      </div>
    </header>
  )
}