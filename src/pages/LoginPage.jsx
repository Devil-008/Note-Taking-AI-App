import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore'; // Auth store

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { signIn, signInWithGoogle, signInWithGitHub } = useAuthStore(); // add social logins

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
  await signIn(email, password);
      navigate('/dashboard'); // Redirect to dashboard on successful login
    } catch (error) {
      console.error('Login failed:', error.message);
      // You might want to show an error message to the user
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-6">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline dark:bg-gray-700 dark:text-white dark:border-gray-600"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline dark:bg-gray-700 dark:text-white dark:border-gray-600"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline dark:bg-blue-600 dark:hover:bg-blue-800"
            >
              Sign In
            </button>
            <Link to="/signup" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-600">
              Don't have an account? Sign Up
            </Link>
          </div>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">Or continue with</span>
          </div>
        </div>
        {/* Social buttons - fixed-size to avoid huge icons */}
        <div className="flex justify-center gap-3" style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          <button
            onClick={async () => { try { await signInWithGoogle(); } catch (e) { console.error(e); } }}
            title="Continue with Google"
            className="flex items-center justify-center border rounded-full transition"
            style={{ width: 40, height: 40, borderColor: 'rgba(107,114,128,0.4)', backgroundColor: 'rgba(255,255,255,0.8)' }}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.805 10.023h-9.765v3.977h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.188s2.75-6.188 6.125-6.188c1.922 0 3.211.82 3.953 1.523l2.703-2.625c-1.711-1.57-3.914-2.523-6.656-2.523-5.523 0-10 4.477-10 10s4.477 10 10 10c5.781 0 9.594-4.055 9.594-9.773 0-.656-.07-1.148-.156-1.551z"/>
              <path d="M12.04 22c2.7 0 4.963-.89 6.617-2.422l-3.156-2.578c-.867.617-2.016 1.055-3.461 1.055-2.656 0-4.906-1.789-5.711-4.188h-3.375v2.625c1.664 3.289 5.164 5.508 9.086 5.508z"/>
              <path d="M6.329 13.867c-.203-.617-.32-1.273-.32-1.867s.117-1.25.32-1.867v-2.625h-3.375c-.68 1.336-1.07 2.82-1.07 4.492s.391 3.156 1.07 4.492l3.375-2.625z"/>
              <path d="M12.04 7.938c1.477 0 2.484.641 3.055 1.18l2.242-2.18c-1.086-1.008-2.484-1.625-5.297-1.625-3.922 0-7.422 2.219-9.086 5.508l3.375 2.625c.805-2.398 3.055-4.188 5.711-4.188z"/>
            </svg>
          </button>
          <button
            onClick={async () => { try { await signInWithGitHub(); } catch (e) { console.error(e); } }}
            title="Continue with GitHub"
            className="flex items-center justify-center border rounded-full transition"
            style={{ width: 40, height: 40, borderColor: 'rgba(107,114,128,0.4)', backgroundColor: 'rgba(255,255,255,0.8)' }}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.415-4.042-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
