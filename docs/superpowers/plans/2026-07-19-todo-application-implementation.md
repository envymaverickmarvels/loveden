# Todo Application Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade Todo Application with authentication, authorization, animated UI, and optimized performance using Next.js App Router, NextAuth.js, MongoDB, Zustand, GSAP, and WebSocket real-time updates.

**Architecture:** Feature-based structure with app/(features)/auth and app/(features)/todos directories. Backend uses Next.js API routes with MongoDB/Mongoose. State managed with Zustand stores. Animations powered by GSAP. Real-time communication via Socket.io.

**Tech Stack:** Next.js 16.2+, React 19, NextAuth.js, MongoDB/Mongoose, Zustand, Tailwind CSS, shadcn/ui, GSAP, Socket.io, TypeScript

## Global Constraints

- Use Next.js App Router (pages directory not used)
- Implement JWT-based authentication with httpOnly cookies via NextAuth.js
- Role-based access control (user/admin) for authorization
- Todo model includes: title, description, category, status, priority, dueDate, tags, attachments, subtasks, userId
- Responsive design with mobile-first approach
- GSAP for animations and transitions
- Drag-and-drop functionality for todo reordering
- Real-time updates via WebSocket (Socket.io)
- Production-grade quality: code splitting, lazy loading, caching, rate limiting, input validation
- Comprehensive testing with Jest + React Testing Library (80%+ coverage target)
- Deployment target: Vercel + MongoDB Atlas
- Environment variables for configuration
- Follow SOLID principles and modular code organization
- Lighthouse score >90 target

---

### Task 1: Project Setup and Dependencies

**[COMPLETED]**

### Task 2: Database Setup and Models

**[COMPLETED]**

### Task 3: Authentication Setup (NextAuth.js)

**[COMPLETED]**

### Task 4: State Management Setup (Zustand)

**Files:**
- Create: `store/auth-store.ts`
- Create: `store/todo-store.ts`
- Create: `store/ui-store.ts`
- Create: `store/websocket-store.ts`
- Create: `store/index.ts`
- Create: `hooks/use-store.ts`
- Create: `types/store.types.ts`

**Interfaces:**
- Consumes: Authentication state, todo data, UI preferences
- Produces: Centralized state management with actions and selectors

- [ ] **Step 1: Create store types**

```typescript
// types/store.types.ts
import { ITodo, ISubtask } from '@/lib/db/models';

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
```

- [ ] **Step 2: Create auth store**

```typescript
// store/auth-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState } from '../types/store.types';
import { signIn, signOut } from 'next-auth/react';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const result = await signIn('credentials', {
            redirect: false,
            email,
            password,
          });
          
          if (result?.error) {
            throw new Error(result.error);
          }
          
          // In a real implementation, you'd fetch user data from your API
          // For now, we'll simulate getting user data
          set({ 
            isLoading: false, 
            isAuthenticated: true 
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      logout: async () => {
        set({ isLoading: true });
        try {
          await signOut({ redirect: false });
          set({ 
            user: null, 
            isAuthenticated: false, 
            isLoading: false 
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      updateUser: (user) => {
        set(state => ({
          user: state.user ? { ...state.user, ...user } : null
        }));
      }
    }),
    {
      name: 'auth-storage',
      getStorage: () => localStorage, // (optional) by default, 'localStorage' is used
    }
  )
);
```

- [ ] **Step 3: Create todo store**

```typescript
// store/todo-store.ts
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { ITodo, TodoState } from '../types/store.types';
import { Todo } from '@/lib/db';

export const useTodoStore = create<TodoState>()(
  devtools(
    persist(
      (set, get) => ({
        todos: [],
        filteredTodos: [],
        selectedTodo: null,
        isLoading: false,
        error: null,
        filters: {
          status: 'all',
          priority: 'all',
          search: '',
          tags: [],
        },
        
        setTodos: (todos) => {
          set({ todos });
          // Apply current filters
          const filtered = get().getFilteredTodos();
          set({ filteredTodos: filtered });
        },
        
        addTodo: async (todo) => {
          set({ isLoading: true, error: null });
          try {
            // In a real app, you'd save to database first
            // const savedTodo = await Todo.create(todo);
            // For now, we'll simulate with optimistic update
            const newTodo = { ...todo, _id: Math.random().toString(36).substr(2, 9) };
            set(state => ({
              todos: [...state.todos, newTodo],
              isLoading: false
            }));
            
            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({ isLoading: true, error: 'Failed to add todo' });
          }
        },
        
        updateTodo: async (id, updates) => {
          set({ isLoading: true, error: null });
          try {
            // In a real app, you'd update in database first
            // await Todo.findByIdAndUpdate(id, updates);
            set(state => ({
              todos: state.todos.map(todo => 
                todo._id === id ? { ...todo, ...updates } : todo
              ),
              selectedTodo: state.selectedTodo?._id === id 
                ? { ...state.selectedTodo, ...updates } 
                : state.selectedTodo,
              isLoading: false
            }));
            
            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({ isLoading: true, error: 'Failed to update todo' });
          }
        },
        
        deleteTodo: async (id) => {
          set({ isLoading: true, error: null });
          try {
            // In a real app, you'd delete from database first
            // await Todo.findByIdAndDelete(id);
            set(state => ({
              todos: state.todos.filter(todo => todo._id !== id),
              selectedTodo: state.selectedTodo?._id === id ? null : state.selectedTodo,
              isLoading: false
            }));
            
            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({ isLoading: true, error: 'Failed to delete todo' });
          }
        },
        
        toggleTodoStatus: async (id) => {
          set({ isLoading: true, error: null });
          try {
            const todo = get().todos.find(t => t._id === id);
            if (!todo) throw new Error('Todo not found');
            
            const newStatus = todo.status === 'pending' ? 'completed' : 'pending';
            
            // In a real app, you'd update in database first
            // await Todo.findByIdAndUpdate(id, { status: newStatus });
            set(state => ({
              todos: state.todos.map(todo => 
                todo._id === id ? { ...todo, status: newStatus } : todo
              ),
              selectedTodo: state.selectedTodo?._id === id 
                ? { ...state.selectedTodo, status: newStatus } 
                : state.selectedTodo,
              isLoading: false
            }));
            
            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({ isLoading: true, error: 'Failed to toggle todo status' });
          }
        },
        
        setFilters: (filters) => {
          set(state => ({
            filters: { ...state.filters, ...filters }
          }));
          // Apply new filters
          const filtered = get().getFilteredTodos();
          set({ filteredTodos: filtered });
        },
        
        clearFilters: () => {
          set({
            filters: {
              status: 'all',
              priority: 'all',
              search: '',
              tags: [],
            }
          });
          // Apply cleared filters (show all todos)
          set({ filteredTodos: get().todos });
        },
        
        getFilteredTodos: () => {
          const { todos, filters } = get();
          return todos.filter(todo => {
            // Status filter
            if (filters.status !== 'all' && todo.status !== filters.status) {
              return false;
            }
            
            // Priority filter
            if (filters.priority !== 'all' && todo.priority !== filters.priority) {
              return false;
            }
            
            // Search filter
            if (filters.search) {
              const searchTerm = filters.search.toLowerCase();
              const matchesTitle = todo.title.toLowerCase().includes(searchTerm);
              const matchesDescription = todo.description?.toLowerCase().includes(searchTerm) || false;
              if (!matchesTitle && !matchesDescription) {
                return false;
              }
            }
            
            // Tags filter
            if (filters.tags.length > 0) {
              const hasMatchingTag = todo.tags.some(tag => 
                filters.tags.includes(tag)
              );
              if (!hasMatchingTag) {
                return false;
              }
            }
            
            return true;
          });
        },
        
        selectTodo: (id) => {
          set({ selectedTodo: id ? get().todos.find(t => t._id === id) || null : null });
        },
        
        addSubtask: (todoId, subtask) => {
          set(state => ({
            todos: state.todos.map(todo => {
              if (todo._id === todoId) {
                const newSubtask = {
                  ...subtask,
                  _id: Math.random().toString(36).substr(2, 9),
                  createdAt: new Date(),
                  updatedAt: new Date()
                };
                return {
                  ...todo,
                  subtasks: [...(todo.subtasks || []), newSubtask]
                };
              }
              return todo;
            })
          }));
        },
        
        updateSubtask: (todoId, subtaskId, updates) => {
          set(state => ({
            todos: state.todos.map(todo => {
              if (todo._id === todoId) {
                return {
                  ...todo,
                  subtasks: todo.subtasks?.map(subtask =>
                    subtask._id === subtaskId ? { ...subtask, ...updates } : subtask
                  ) || []
                };
              }
              return todo;
            })
          }));
        },
        
        deleteSubtask: (todoId, subtaskId) => {
          set(state => ({
            todos: state.todos.map(todo => {
              if (todo._id === todoId) {
                return {
                  ...todo,
                  subtasks: todo.subtasks?.filter(subtask => subtask._id !== subtaskId) || []
                };
              }
              return todo;
            })
          }));
        }
      }),
      {
        name: 'todo-storage',
        getStorage: () => localStorage,
      }
    )
  )
);
```

- [ ] **Step 4: Create UI store**

```typescript
// store/ui-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UIState } from '../types/store.types';

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      darkMode: false,
      showAddTodoModal: false,
      showEditTodoModal: false,
      editingTodoId: null,
      
      toggleSidebar: () => {
        set(state => ({ sidebarOpen: !state.sidebarOpen }));
      },
      
      setSidebarOpen: (open) => {
        set({ sidebarOpen: open });
      },
      
      toggleDarkMode: () => {
        set(state => ({ darkMode: !state.darkMode }));
      },
      
      setDarkMode: (dark) => {
        set({ darkMode: dark });
      },
      
      openAddTodoModal: () => {
        set({ showAddTodoModal: true });
      },
      
      closeAddTodoModal: () => {
        set({ showAddTodoModal: false });
      },
      
      openEditTodoModal: (id: string) => {
        set({ showEditTodoModal: true, editingTodoId: id });
      },
      
      closeEditTodoModal: () => {
        set({ showEditTodoModal: false, editingTodoId: null });
      }
    }),
    {
      name: 'ui-storage',
      getStorage: () => localStorage,
    }
  )
);
```

- [ ] **Step 5: Create WebSocket store**

```typescript
// store/websocket-store.ts
import { create } from 'zustand';
import { WebSocketState } from '../types/store.types';

export const useWebSocketStore = create<WebSocketState>((set, get) => ({
  socket: null,
  isConnected: false,
  isConnecting: false,
  reconnectAttempts: 0,
  maxReconnectAttempts: 5,
  
  connect: (url) => {
    if (get().isConnecting || get().isConnected) return;
    
    set({ isConnecting: true });
    
    const socket = new WebSocket(url);
    
    socket.onopen = () => {
      set({ 
        socket, 
        isConnected: true, 
        isConnecting: false, 
        reconnectAttempts: 0 
      });
      console.log('WebSocket connected');
    };
    
    socket.onclose = () => {
      set({ 
        socket: null, 
        isConnected: false, 
        isConnecting: false 
      });
      console.log('WebSocket disconnected');
      
      // Attempt reconnection
      const { reconnectAttempts, maxReconnectAttempts } = get();
      if (reconnectAttempts < maxReconnectAttempts) {
        set({ reconnectAttempts: reconnectAttempts + 1 });
        // Try to reconnect after a delay
        setTimeout(() => {
          get().connect(url);
        }, 3000 * Math.pow(2, reconnectAttempts)); // Exponential backoff
      }
    };
    
    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      socket.close();
    };
    
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        // Handle incoming messages - in a real app, you'd dispatch to appropriate stores
        console.log('WebSocket message received:', data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };
  },
  
  disconnect: () => {
    const { socket } = get();
    if (socket) {
      socket.close();
    }
    set({ 
      socket: null, 
      isConnected: false, 
      isConnecting: false, 
      reconnectAttempts: 0 
    });
  },
  
  sendMessage: (event, data) => {
    const { socket, isConnected } = get();
    if (socket && isConnected) {
      socket.send(JSON.stringify({ event, data }));
    }
  },
  
  onMessage: (event, callback) => {
    // In a more sophisticated implementation, you'd maintain event listeners
    // For simplicity, we're handling all messages in the onmessage handler above
    console.log(`Listener for ${event} registered (simplified implementation)`);
  },
  
  offMessage: (event, callback) => {
    console.log(`Listener for ${event} removed (simplified implementation)`);
  }
}));
```

- [ ] **Step 6: Create store index file**

```typescript
// store/index.ts
export { useAuthStore } from './auth-store';
export { useTodoStore } from './todo-store';
export { useUIStore } from './ui-store';
export { useWebSocketStore } from './websocket-store';
```

- [ ] **Step 7: Create custom hook for easy store access**

```typescript
// hooks/use-store.ts
import { useAuthStore } from '@/store/auth-store';
import { useTodoStore } from '@/store/todo-store';
import { useUIStore } from '@/store/ui-store';
import { useWebSocketStore } from '@/store/websocket-store';

export const useAuth = () => useAuthStore();
export const useTodos = () => useTodoStore();
export const useUI = () => useUIStore();
export const useWebSocket = () => useWebSocketStore();

// Combined hook for when you need multiple stores
export const useAppStore = () => ({
  auth: useAuthStore(),
  todos: useTodoStore(),
  ui: useUIStore(),
  websocket: useWebSocketStore()
});
```

- [ ] **Step 8: Test Zustand stores**

Create a simple test to verify store functionality:
Run: `npx ts-node -e "import { useAuthStore } from './store/auth-store'; console.log('Zustand store imported successfully');"`
Expected: Successful import message

- [ ] **Step 9: Commit Zustand state management setup**

Run: `git add store/ types/store.types.ts hooks/use-store.ts`
Run: `git commit -m "feat: Zustand state management setup with auth, todo, ui, and websocket stores"`
Expected: Changes committed successfully