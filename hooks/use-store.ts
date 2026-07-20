import { useAuthStore } from '@/store/auth-store.ts';
import { useTodoStore } from '@/store/todo-store.ts';
import { useUIStore } from '@/store/ui-store.ts';
import { useWebSocketStore } from '@/store/websocket-store.ts';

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