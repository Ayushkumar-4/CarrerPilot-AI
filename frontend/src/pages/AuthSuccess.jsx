import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function AuthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const name = params.get('name');

    if (token) {
      localStorage.setItem('token', token);
      if (name) localStorage.setItem('userName', decodeURIComponent(name));
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  }, [navigate, location]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
         <div className="w-8 h-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin" />
         <p className="text-muted-foreground font-medium animate-pulse">Completing authentication...</p>
      </div>
    </div>
  );
}
