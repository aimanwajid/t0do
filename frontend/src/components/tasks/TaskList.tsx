// frontend/src/components/tasks/TaskList.tsx
'use client';

import { useState } from 'react';
import { Task } from '@/types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onTaskUpdated: (task: Task) => void;
  onTaskDeleted: (taskId: string) => void;
}

export const TaskList = ({ tasks, onTaskUpdated, onTaskDeleted }: TaskListProps) => {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const handleEditStart = (taskId: string) => {
    setEditingTaskId(taskId);
  };

  const handleEditComplete = () => {
    setEditingTaskId(null);
  };

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={editingTaskId === task.id}
          onEditStart={() => handleEditStart(task.id)}
          onEditComplete={handleEditComplete}
          onTaskUpdated={onTaskUpdated}
          onTaskDeleted={onTaskDeleted}
        />
      ))}
    </div>
  );
};