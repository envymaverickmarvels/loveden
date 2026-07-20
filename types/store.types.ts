// Import our database models
import { ITodo, ISubtask } from '../lib/db/models.ts';

// Auth store types
export interface AuthState {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
  } | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (user: Partial<AuthState['user']>) => void;
}

// Todo store types
export interface TodoState {
  todos: ITodo[];
  filteredTodos: ITodo[];
  selectedTodo: ITodo | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    status: 'all' | 'pending' | 'completed';
    priority: 'all' | 'low' | 'medium' | 'high';
    search: string;
    tags: string[];
  };
  setTodos: (todos: ITodo[]) => void;
  addTodo: (todo: ITodo) => void;
  updateTodo: (id: string, updates: Partial<ITodo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodoStatus: (id: string) => void;
  setFilters: (filters: Partial<TodoState['filters']>) => void;
  clearFilters: () => void;
  getFilteredTodos: () => ITodo[];
  selectTodo: (id: string | null) => void;
  addSubtask: (todoId: string, subtask: Omit<ISubtask, '_id' | 'createdAt' | 'updatedAt'>) => void;
  updateSubtask: (todoId: string, subtaskId: string, updates: Partial<ISubtask>) => void;
  deleteSubtask: (todoId: string, subtaskId: string) => void;
}

// UI store types
export interface UIState {
  sidebarOpen: boolean;
  darkMode: boolean;
  showAddTodoModal: boolean;
  showEditTodoModal: boolean;
  editingTodoId: string | null;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleDarkMode: () => void;
  setDarkMode: (dark: boolean) => void;
  openAddTodoModal: () => void;
  closeAddTodoModal: () => void;
  openEditTodoModal: (id: string) => void;
  closeEditTodoModal: () => void;
}

// WebSocket store types
export interface WebSocketState {
  socket: WebSocket | null;
  isConnected: boolean;
  isConnecting: boolean;
  reconnectAttempts: number;
  maxReconnectAttempts: number;
  connect: (url: string) => void;
  disconnect: () => void;
  sendMessage: (event: string, data: any) => void;
  onMessage: (event: string, callback: (data: any) => void) => void;
  offMessage: (event: string, callback: (data: any) => void) => void;
}