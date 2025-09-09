import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const ProtectedRoute = ({ children }) => {
  const { session, setSession } = useAuthStore();

  useEffect(() => {
    const checkSession = async () => {
      // This is just to ensure we have the session on initial load
      // The onAuthStateChange in the store should handle this mostly
    };
    checkSession();
  }, [setSession]);

  if (!session) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
