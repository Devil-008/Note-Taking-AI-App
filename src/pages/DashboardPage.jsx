import React, { useState } from 'react';
import useAuthStore from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import NoteList from '../components/NoteList';
import NoteEditor from '../components/NoteEditor';
import ThemeToggleButton from '../components/ThemeToggleButton';

const DashboardPage = () => {
  const { user, signOut } = useAuthStore();
  const navigate = useNavigate();
  const [selectedNote, setSelectedNote] = useState(null);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleSaveNote = () => {
    setSelectedNote(null); // Deselect note after saving
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm z-10 border-b dark:border-gray-700">
        <div className="max-w-full mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Notes</h1>
          <div className="flex items-center">
            {user && <p className="mr-4 text-sm text-gray-600 dark:text-gray-300">{user().email}</p>}
            <ThemeToggleButton />
            <button
              onClick={handleLogout}
              className="ml-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <div className="flex-grow flex overflow-hidden">
        <NoteList onSelectNote={setSelectedNote} />
        <NoteEditor selectedNote={selectedNote} onSave={handleSaveNote} />
      </div>
    </div>
  );
};

export default DashboardPage;