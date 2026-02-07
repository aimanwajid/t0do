// frontend/src/app/(main)/dashboard/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApi } from '@/lib/api';
import { TaskList } from '@/components/tasks/TaskList';
import { Task } from '@/types';
import { TaskService } from '@/lib/services/task-service';
import ErrorBoundary from '@/components/ErrorBoundary';

interface UserData {
  user_id: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      // Fetch user data from backend to confirm authentication
      const fetchUserData = async () => {
        try {
          const data = await getApi('/auth/me');
          setUserData(data);
        } catch (error) {
          console.error('Error fetching user data:', error);
          // If there's an error fetching user data, redirect to login
          router.push('/login');
        } finally {
          setLoading(false);
        }
      };

      // Fetch tasks for the dashboard
      const fetchTasks = async () => {
        try {
          setError(null); // Reset error state
          const tasksData = await TaskService.getTasks();
          setTasks(tasksData);
        } catch (error) {
          console.error('Error fetching tasks:', error);
          setError('Failed to load tasks. Please try again later.');
        } finally {
          setTasksLoading(false);
        }
      };

      fetchUserData();
      fetchTasks();
    } else {
      setLoading(false);
    }
  }, [status, router]);

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const handleTaskDeleted = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  if (loading || status === 'loading') {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  if (!session || status === 'unauthenticated') {
    return null; // Redirect will happen via useEffect
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Dashboard</h1>
      <p className="text-lg text-center">Welcome, {session.user?.name || session.user?.email}!</p>
      {userData && (
        <p className="text-center text-gray-600">User ID: {userData.user_id}</p>
      )}
      
      <div className="mt-8 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Recent Tasks</h2>
        
        {error && (
          <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}

        {tasksLoading ? (
          <div className="animate-pulse flex space-x-4">
            <div className="flex-1 space-y-4 py-1">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded"></div>
                <div className="h-4 bg-gray-300 rounded w-5/6"></div>
              </div>
            </div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-10">
            <h3 className="text-xl font-medium text-gray-900">No tasks yet</h3>
            <p className="mt-2 text-gray-500">Get started by creating your first task</p>
            <a href="/tasks" className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Create Task
            </a>
          </div>
        ) : (
          <ErrorBoundary>
            <TaskList
              tasks={tasks}
              onTaskUpdated={handleTaskUpdated}
              onTaskDeleted={handleTaskDeleted}
            />
          </ErrorBoundary>
        )}
      </div>

      <div className="mt-8 text-center">
        <a href="/tasks" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          View All Tasks
        </a>
      </div>
    </div>
  );
}