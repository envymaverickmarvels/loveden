import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState } from '../types/store.types.ts';
import { signIn, signOut, getSession } from 'next-auth/react';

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

          // Get user data from session
          const session = await getSession();
          if (session?.user) {
            set({
              isLoading: false,
              isAuthenticated: true,
              user: session.user
            });
          } else {
            // Fallback if session doesn't contain user data
            set({
              isLoading: false,
              isAuthenticated: true,
              user: { id: '1', name: email.split('@')[0], email, role: 'user' }
            });
          }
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
      },

      // Initialize auth state from session
      initializeAuth: async () => {
        set({ isLoading: true });
        try {
          const session = await getSession();
          if (session?.user) {
            set({
              isLoading: false,
              isAuthenticated: true,
              user: session.user
            });
          } else {
            set({
              isLoading: false,
              isAuthenticated: false,
              user: null
            });
          }
        } catch (error) {
          set({ isLoading: false, isAuthenticated: false, user: null });
        }
      }
    }),
    {
      name: 'auth-storage',
      storage: () => localStorage,
    }
  )
);