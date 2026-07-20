import { useTodoStore } from '@/store/todo-store';
import { useUIStore } from '@/store/ui-store';
import TodoItem from './TodoItem';
import { AddTodoModal } from './AddTodoModal';
import { EditTodoModal } from './EditTodoModal';
import { FilterControls } from './FilterControls';
import { TodoStats } from './TodoStats';
import { TodoDetailSidebar } from './TodoDetailSidebar';
import { SubtaskManager } from './SubtaskManager';

export default function TodoList() {
  const {
    todos,
    filteredTodos,
    selectedTodo,
    isLoading,
    error,
    filters,
    setFilters,
    clearFilters,
    selectTodo
  } = useTodoStore();

  const {
    showAddTodoModal,
    showEditTodoModal,
    editingTodoId,
    openAddTodoModal,
    closeAddTodoModal,
    openEditTodoModal,
    closeEditTodoModal
  } = useUIStore();

  // Handle filtering UI events
  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <TodoStats
        totalTodos={todos.length}
        filteredTodos={filteredTodos.length}
      />

      {/* Filter Controls */}
      <FilterControls
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full border-4 border-t-indigo-600 border-b-indigo-600 w-12 h-12"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading todos...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
          <p>{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !error && filteredTodos.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 mx-auto text-gray-400">
            {/* Empty state icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m2 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-gray-100">
            No todos found
          </h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Try adjusting your filters or add a new todo.
          </p>
        </div>
      )}

      {/* Todo List */}
      {!isLoading && !error && (
        <div className="space-y-4">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo._id || todo.id}
              todo={todo}
              isSelected={selectedTodo?._id === todo._id || selectedTodo?.id === todo.id}
              onSelect={() => selectTodo(todo._id || todo.id)}
            />
          ))}
        </div>
      )}

      {/* Add Todo Modal */}
      {showAddTodoModal && (
        <AddTodoModal
          isOpen={showAddTodoModal}
          onClose={closeAddTodoModal}
        />
      )}

      {/* Edit Todo Modal */}
      {showEditTodoModal && editingTodoId && (
        <EditTodoModal
          isOpen={showEditTodoModal}
          onClose={closeEditTodoModal}
          todoId={editingTodoId}
        />
      )}

      {/* Todo Detail Sidebar (when a todo is selected) */}
      {selectedTodo && (
        <TodoDetailSidebar
          todo={selectedTodo}
          isOpen={true}
          onClose={() => selectTodo(null)}
          onSelect={selectTodo}
        />
      )}

      {/* Subtask Manager (when a todo is selected and has subtasks) */}
      {selectedTodo && selectedTodo.subtasks && selectedTodo.subtasks.length > 0 && (
        <SubtaskManager
          todoId={selectedTodo._id || selectedTodo.id}
          subtasks={selectedTodo.subtasks}
          onSubtasksChange={(updatedSubtasks) => {
            const { updateTodo } = useTodoStore();
            updateTodo(selectedTodo._id || selectedTodo.id, {
              subtasks: updatedSubtasks
            });
          }}
        />
      )}
    </div>
  );
}