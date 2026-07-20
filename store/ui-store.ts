import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UIState } from '../types/store.types.ts';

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
      storage: () => localStorage,
    }
  )
);