// frontend/src/lib/services/task-service.ts
import { Task } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

class TaskApiService {
  private async getAuthHeaders(): Promise<HeadersInit> {
    // Get the JWT token from NextAuth session
    // Since we can't directly access the JWT token from NextAuth in a service,
    // we'll need to implement a custom solution to retrieve it
    const token = await this.getJWTToken();

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  private async getJWTToken(): Promise<string | null> {
    // In a real app, you would retrieve the JWT token from wherever it's stored
    // For now, we'll try to get it from a cookie or localStorage if it's available
    if (typeof window !== 'undefined') {
      // Try to get token from localStorage (if stored there)
      const token = localStorage.getItem('auth-token');
      if (token) {
        return token;
      }

      // Or try to get from a cookie
      const cookies = document.cookie.split(';');
      for (const cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'auth-token') {
          return value;
        }
      }
    }
    return null;
  }

  private async getUserId(): Promise<string | null> {
    // Get user ID from session
    if (typeof window !== 'undefined') {
      try {
        // Fetch session from NextAuth API route
        const sessionResponse = await fetch('/api/auth/session');
        if (sessionResponse.ok) {
          const session = await sessionResponse.json();
          return session?.user?.id;
        }
      } catch (error) {
        console.error('Error fetching session:', error);
      }
    }
    return null;
  }

  async getTasks(): Promise<Task[]> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks`, {
        headers: await this.getAuthHeaders(),
        credentials: 'include', // Include cookies in requests
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.status} ${response.statusText}`);
      }

      // The backend returns tasks directly, not wrapped in success/data
      const tasks: Task[] = await response.json();
      return tasks;
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  async getTaskById(id: string): Promise<Task> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks/${id}`, {
        headers: await this.getAuthHeaders(),
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch task: ${response.status} ${response.statusText}`);
      }

      // The backend returns task directly, not wrapped in success/data
      const task: Task = await response.json();
      return task;
    } catch (error) {
      console.error('Error fetching task:', error);
      throw error;
    }
  }

  async createTask(taskData: Partial<Task>): Promise<Task> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks`, {
        method: 'POST',
        headers: await this.getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify({
          title: taskData.title,
          description: taskData.description || '',
          completed: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to create task: ${response.status} ${response.statusText}`);
      }

      // The backend returns task directly, not wrapped in success/data
      const task: Task = await response.json();
      return task;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks/${id}`, {
        method: 'PUT',
        headers: await this.getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error(`Failed to update task: ${response.status} ${response.statusText}`);
      }

      // The backend returns task directly, not wrapped in success/data
      const task: Task = await response.json();
      return task;
    } catch (error) {
      console.error('Error updating task:', error);
      throw error;
    }
  }

  async deleteTask(id: string): Promise<void> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks/${id}`, {
        method: 'DELETE',
        headers: await this.getAuthHeaders(),
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete task: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      throw error;
    }
  }

  async toggleTaskCompletion(id: string): Promise<Task> {
    try {
      // Get user ID from session
      const userId = await this.getUserId();
      if (!userId) {
        throw new Error('User not authenticated');
      }

      // First get the current task to determine the new completion state
      const currentTask = await this.getTaskById(id);
      const newCompletedState = !currentTask.completed;

      const response = await fetch(`${API_BASE_URL}/${userId}/tasks/${id}/complete`, {
        method: 'PATCH',
        headers: await this.getAuthHeaders(),
        credentials: 'include',
        body: JSON.stringify({ completed: newCompletedState })
      });

      if (!response.ok) {
        throw new Error(`Failed to toggle task completion: ${response.status} ${response.statusText}`);
      }

      // The backend returns task directly, not wrapped in success/data
      const task: Task = await response.json();
      return task;
    } catch (error) {
      console.error('Error toggling task completion:', error);
      throw error;
    }
  }
}

export const TaskService = new TaskApiService();