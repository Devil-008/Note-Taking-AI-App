import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const HomePage = () => {
  const navigate = useNavigate();
  const { session } = useAuthStore();

  useEffect(() => {
    if (session) {
      navigate('/dashboard');
    }
  }, [session, navigate]);

  // Render login/signup links if not logged in
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center text-center">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">Welcome to Notes</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">Your simple and powerful note-taking application.</p>
        <div className="flex space-x-4">
            <button onClick={() => navigate('/login')} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg">
                Log In
            </button>
            <button onClick={() => navigate('/signup')} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg">
                Sign Up
            </button>
        </div>
    </div>
  );
};

export default HomePage;