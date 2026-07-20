import { useUIStore } from '@/store/ui-store'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const pathname = usePathname()

  return (
    <aside
      className={`flex-shrink-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
           ${sidebarOpen ? '' : 'translate-x-[-100%]'}
           transition-transform duration-300 ease-in-out`}
    >
      <div className="flex h-full flex-col p-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Todo App
          </h2>
          <button
            onClick={toggleSidebar}
            className="p-2 rounded text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {/* Menu icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <nav className="mt-6 space-y-2 flex-1">
          <Link
            href="/todos"
            className={`flex items-center p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700
                 ${pathname === '/todos' ? 'bg-indigo-50 text-indigo-600' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 4l-2-2-8 8-2-2-2 2v7a2 2 0 002 2h2v2a2 2 0 002 2h6v-2a2 2 0 002-2h2V6a2 2 0 00-2-2z" clipRule="evenodd" />
            </svg>
            <span className="ml-3">Todos</span>
          </Link>

          {/* Add more navigation links as needed */}
          {/* Example:
          <Link
            href="/profile"
            className={`flex items-center p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700
                 ${pathname === '/profile' ? 'bg-indigo-50 text-indigo-600' : ''}`}
          >
            <svg ...>Profile Icon</svg>
            <span className="ml-3">Profile</span>
          </Link>
          */}
        </nav>

        {/* Spacer to push content to top */}
        <div className="mt-auto" />

        {/* Optional: Footer content */}
        <div className="text-xs text-gray-500 dark:text-gray-400">
          <p className="mb-1">v1.0.0</p>
        </div>
      </div>
    </aside>
  )
}