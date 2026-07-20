import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Trash2 } from 'lucide-react';
import { Check } from 'lucide-react';

interface SubtaskManagerProps {
  todoId: string | null;
  subtasks: any[]; // Array of subtask objects
  onSubtasksChange: (subtasks: any[]) => void;
}

export default function SubtaskManager({
  todoId,
  subtasks,
  onSubtasksChange
}: SubtaskManagerProps) {
  const [subtaskInput, setSubtaskInput] = useState('');

  const addSubtask = () => {
    if (!subtaskInput.trim() || !todoId) return;

    const newSubtask = {
      id: Math.random().toString(36).substr(2, 9),
      title: subtaskInput.trim(),
      completed: false
    };

    onSubtasksChange([...subtasks, newSubtask]);
    setSubtaskInput('');
  };

  const toggleSubtask = (subtaskId: string) => {
    if (!todoId) return;

    const updatedSubtasks = subtasks.map(subtask =>
      subtask.id === subtaskId
        ? { ...subtask, completed: !subtask.completed }
        : subtask
    );

    onSubtasksChange(updatedSubtasks);
  };

  const deleteSubtask = (subtaskId: string) => {
    if (!todoId) return;

    const updatedSubtasks = subtasks.filter(
      subtask => subtask.id !== subtaskId
    );

    onSubtasksChange(updatedSubtasks);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between space-x-3">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Subtasks
        </h3>
        <div className="flex items-center">
          <input
            type="text"
            value={subtaskInput}
            onChange={(e) => setSubtaskInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                addSubtask();
              }
            }}
            placeholder="Add a subtask..."
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 w-full max-w-xs"
          />
          <button
            onClick={addSubtask}
            disabled={!subtaskInput.trim() || !todoId}
            className={`px-3 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 ${!subtaskInput.trim() || !todoId ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {subtasks.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 py-4">
          No subtasks yet. Add one above!
        </p>
      ) : (
        <div className="space-y-2">
          {subtasks.map((subtask) => (
            <div
              key={subtask.id}
              className="flex items-center justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={subtask.completed}
                  onChange={() => toggleSubtask(subtask.id)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <span
                  className={`flex-1 min-w-0 break-words
                         ${subtask.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}
                >
                  {subtask.title}
                </span>
              </div>
              <button
                onClick={() => deleteSubtask(subtask.id)}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-900"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}