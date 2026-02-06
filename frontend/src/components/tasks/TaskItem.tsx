// frontend/src/components/tasks/TaskItem.tsx
'use client';

import { useState } from 'react';
import { Task } from '@/types';
import { TaskService } from '@/lib/services/task-service';

interface TaskItemProps {
  task: Task;
  isEditing: boolean;
  onEditStart: () => void;
  onEditComplete: () => void;
  onTaskUpdated: (task: Task) => void;
  onTaskDeleted: (taskId: string) => void;
}

export const TaskItem = ({ 
  task, 
  isEditing, 
  onEditStart, 
  onEditComplete, 
  onTaskUpdated, 
  onTaskDeleted 
}: TaskItemProps) => {
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [isCompleting, setIsCompleting] = useState(false);

  const handleSave = async () => {
    try {
      const updatedTask = await TaskService.updateTask(task.id, {
        ...task,
        title: editedTitle,
        description: editedDescription,
      });
      onTaskUpdated(updatedTask);
      onEditComplete();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setEditedDescription(task.description);
    onEditComplete();
  };

  const handleToggleComplete = async () => {
    try {
      setIsCompleting(true);
      const updatedTask = await TaskService.updateTask(task.id, {
        ...task,
        completed: !task.completed,
      });
      onTaskUpdated(updatedTask);
    } catch (error) {
      console.error('Error updating task status:', error);
    } finally {
      setIsCompleting(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await TaskService.deleteTask(task.id);
        onTaskDeleted(task.id);
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  return (
    <div className={`border rounded-lg p-4 ${task.completed ? 'bg-green-50' : 'bg-white'}`}>
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="w-full p-2 border rounded mb-2"
            placeholder="Task title"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="w-full p-2 border rounded mb-2"
            placeholder="Task description"
            rows={3}
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-start">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              disabled={isCompleting}
              className="mt-1 mr-3 h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <div className="flex-1">
              <h3 className={`text-lg font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className={`mt-1 ${task.completed ? 'line-through text-gray-500' : 'text-gray-600'}`}>
                  {task.description}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Created: {new Date(task.createdAt).toLocaleDateString()}
                {task.completed && task.completedAt && (
                  <> | Completed: {new Date(task.completedAt).toLocaleDateString()}</>
                )}
              </p>
            </div>
            <div className="flex space-x-2 ml-2">
              <button
                onClick={onEditStart}
                className="text-blue-600 hover:text-blue-900"
                title="Edit task"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="text-red-600 hover:text-red-900"
                title="Delete task"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};