// frontend/src/app/(main)/dashboard/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getApi } from '@/lib/api';

interface UserData {
  user_id: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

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

      fetchUserData();
    } else {
      setLoading(false);
    }
  }, [status, router]);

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
      <div className="mt-8 text-center">
        <a href="/tasks" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Go to Tasks
        </a>
      </div>
    </div>
  );
}