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
    <div className="dashboard">
      <header className="header">
        <div className="nav">
          <div className="brand">
            <div className="brand-badge">N</div>
            <div className="brand-name">Notes</div>
          </div>
          <div className="nav-actions">
            {user && <p className="user-email">{user().email}</p>}
            <ThemeToggleButton />
            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          </div>
        </div>
      </header>
      <div className="workspace">
        <NoteList onSelectNote={setSelectedNote} />
        <NoteEditor selectedNote={selectedNote} onSave={handleSaveNote} />
      </div>
    </div>
  );
};

export default DashboardPage;