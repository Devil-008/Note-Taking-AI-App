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

  // Render hero section if not logged in
  return (
    <div className="hero page-bg">
      <div className="rb-bg" aria-hidden="true">
        <div className="grid-overlay" />
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
        <div className="orb o4" />
        <div className="orb o5" />
      </div>
      <div className="hero-inner animate-fade-up">
        <h1 className="hero-title">Capture ideas. Organize thoughts. Ship faster.</h1>
        <p className="hero-subtitle">A delightful, fast note-taking app with tags, search, and even voice dictation. Your ideas deserve a beautiful home.</p>
        <div className="cta-row">
          <button onClick={() => navigate('/login')} className="btn-gradient">Log In</button>
          <button onClick={() => navigate('/signup')} className="btn btn-outline">Create free account</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;