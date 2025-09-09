import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import loginImg from '../assets/login.png';
import { EnvelopeIcon, LockClosedIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
const SignUpPage = () => {
  const navigate = useNavigate();
  const { signUp, signInWithGoogle, signInWithGitHub } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signUp(email, password);
      alert('Sign up successful! Please check your email to confirm.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      if (provider === 'google') {
        await signInWithGoogle();
      } else if (provider === 'github') {
        await signInWithGitHub();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-wrapper page-bg">
      <div className="auth-shell">
        <div className="auth-media">
          <img src={loginImg} alt="Welcome illustration" />
          <div className="media-overlay" />
        </div>
        <div className="auth-card">
          <div className="auth-card-inner animate-fade-up">
            <h1 className="heading">Create an Account</h1>
            <div className="subtitle">Start your journey with us</div>
            {error && <p className="error-banner">{error}</p>}
            <form onSubmit={handleSignUp} className="form">
              <div className="input-group has-icon">
                <label htmlFor="email" className="label">Email</label>
                <EnvelopeIcon className="input-icon" />
                <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" required />
              </div>
              <div className="input-group has-icon">
                <label htmlFor="password" className="label">Password</label>
                <LockClosedIcon className="input-icon" />
                <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" required />
                <button type="button" className="toggle-visibility" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                </button>
              </div>
              <button type="submit" className="btn-gradient" disabled={loading}>{loading ? 'Signing Up...' : 'Sign Up'}</button>
            </form>
            <div className="divider"><span>Or sign up with</span></div>
            <div className="socials">
              <button className="social-btn" onClick={() => handleSocialLogin('google')} title="Continue with Google">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.805 10.023h-9.765v3.977h5.617c-.242 1.242-1.484 3.648-5.617 3.648-3.375 0-6.125-2.789-6.125-6.188s2.75-6.188 6.125-6.188c1.922 0 3.211.82 3.953 1.523l2.703-2.625c-1.711-1.57-3.914-2.523-6.656-2.523-5.523 0-10 4.477-10 10s4.477 10 10 10c5.781 0 9.594-4.055 9.594-9.773 0-.656-.07-1.148-.156-1.551z"/><path d="M12.04 22c2.7 0 4.963-.89 6.617-2.422l-3.156-2.578c-.867.617-2.016 1.055-3.461 1.055-2.656 0-4.906-1.789-5.711-4.188h-3.375v2.625c1.664 3.289 5.164 5.508 9.086 5.508z"/><path d="M6.329 13.867c-.203-.617-.32-1.273-.32-1.867s.117-1.25.32-1.867v-2.625h-3.375c-.68 1.336-1.07 2.82-1.07 4.492s.391 3.156 1.07 4.492l3.375-2.625z"/><path d="M12.04 7.938c1.477 0 2.484.641 3.055 1.18l2.242-2.18c-1.086-1.008-2.484-1.625-5.297-1.625-3.922 0-7.422 2.219-9.086 5.508l3.375 2.625c.805-2.398 3.055-4.188 5.711-4.188z"/></svg>
              </button>
              <button className="social-btn" onClick={() => handleSocialLogin('github')} title="Continue with GitHub">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.415-4.042-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.466-1.334-5.466-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.553 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.803 5.624-5.475 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
              </button>
            </div>
            <p className="helper-text">Already have an account? <Link to="/login">Log In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
