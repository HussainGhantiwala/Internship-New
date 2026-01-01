'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { removeAuthToken } from '@/lib/auth';
import { authAPI } from '@/lib/api';

export default function DashboardHeader({ user, setUser }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authAPI.getMe();
        if (setUser) {
          setUser(response.user);
        }
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [setUser]);

  const handleLogout = () => {
    removeAuthToken();
    router.push('/login');
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            {!loading && user && (
              <p className="text-sm text-gray-600 mt-1">
                Welcome back, {user.name}!
              </p>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}


