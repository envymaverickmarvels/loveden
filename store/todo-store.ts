import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { ITodo, TodoState } from '../types/store.types.ts';

// Import our database models
import { Todo } from '../lib/db/models.ts';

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

        // Fetch todos from API with filtering
        fetchTodos: async () => {
          set({ isLoading: true, error: null });
          try {
            // Build query parameters from filters
            const { filters } = get();
            const params = new URLSearchParams();

            if (filters.status !== 'all') params.append('status', filters.status);
            if (filters.priority !== 'all') params.append('priority', filters.priority);
            if (filters.search) params.append('search', filters.search);
            filters.tags.forEach(tag => params.append('tags', tag));

            const response = await fetch(`/app/(features)/todos/api?${params.toString()}`);

            if (!response.ok) {
              throw new Error(`Failed to fetch todos: ${response.statusText}`);
            }

            const data = await response.json();
            set({
              todos: data.todos || [],
              filteredTodos: data.todos || [],
              isLoading: false
            });
          } catch (error) {
            set({
              error: error instanceof Error ? error.message : 'Failed to fetch todos',
              isLoading: false
            });
          }
        },

        addTodo: async (todo) => {
          set({ isLoading: true, error: null });
          try {
            const response = await fetch('/app/(features)/todos/api', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(todo),
            });

            if (!response.ok) {
              throw new Error(`Failed to add todo: ${response.statusText}`);
            }

            const newTodo = await response.json();
            set(state => ({
              todos: [...state.todos, newTodo],
              isLoading: false
            }));

            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });

            return newTodo;
          } catch (error) {
            set({
              isLoading: true,
              error: error instanceof Error ? error.message : 'Failed to add todo'
            });
            throw error;
          }
        },

        updateTodo: async (id, updates) => {
          set({ isLoading: true, error: null });
          try {
            const response = await fetch(`/app/(features)/todos/api/${id}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(updates),
            });

            if (!response.ok) {
              throw new Error(`Failed to update todo: ${response.statusText}`);
            }

            const updatedTodo = await response.json();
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

            return updatedTodo;
          } catch (error) {
            set({
              isLoading: true,
              error: error instanceof Error ? error.message : 'Failed to update todo'
            });
            throw error;
          }
        },

        deleteTodo: async (id) => {
          set({ isLoading: true, error: null });
          try {
            const response = await fetch(`/app/(features)/todos/api/${id}`, {
              method: 'DELETE',
            });

            if (!response.ok) {
              throw new Error(`Failed to delete todo: ${response.statusText}`);
            }

            set(state => ({
              todos: state.todos.filter(todo => todo._id !== id),
              selectedTodo: state.selectedTodo?._id === id ? null : state.selectedTodo,
              isLoading: false
            }));

            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({
              isLoading: true,
              error: error instanceof Error ? error.message : 'Failed to delete todo'
            });
            throw error;
          }
        },

        toggleTodoStatus: async (id) => {
          set({ isLoading: true, error: null });
          try {
            const todo = get().todos.find(t => t._id === id);
            if (!todo) throw new Error('Todo not found');

            const newStatus = todo.completed ? false : true;

            const response = await fetch(`/app/(features)/todos/api/${id}`, {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ completed: newStatus }),
            });

            if (!response.ok) {
              throw new Error(`Failed to toggle todo status: ${response.statusText}`);
            }

            const updatedTodo = await response.json();
            set(state => ({
              todos: state.todos.map(todo =>
                todo._id === id ? { ...todo, completed: newStatus } : todo
              ),
              selectedTodo: state.selectedTodo?._id === id
                ? { ...state.selectedTodo, completed: newStatus }
                : state.selectedTodo,
              isLoading: false
            }));

            // Apply filters
            const filtered = get().getFilteredTodos();
            set({ filteredTodos: filtered });
          } catch (error) {
            set({
              isLoading: true,
              error: error instanceof Error ? error.message : 'Failed to toggle todo status'
            });
            throw error;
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
        storage: () => localStorage,
      }
    )
  )
);