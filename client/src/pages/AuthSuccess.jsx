import React, { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Button from '../components/ui/Button';
import '../styles/auth.css';

export default function AuthSuccess() {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const token = searchParams.get('token');
    const name = searchParams.get('name');

    if (token) {
      login(token);
      setStatus('success');
      const timer = setTimeout(() => navigate('/dashboard', { replace: true }), 2000);
      return () => clearTimeout(timer);
    }
    setStatus('error');
  }, [searchParams, login, navigate]);

  return (
    <div className="auth-page">
      <div className="auth-card auth-success-card">
        {status === 'loading' && (
          <>
            <LoadingSpinner size="lg" label="Completing sign in..." />
          </>
        )}
        {status === 'success' && (
          <>
            <div className="success-icon">✓</div>
            <h1>Welcome{searchParams.get('name') ? `, ${searchParams.get('name')}` : ''}!</h1>
            <p>Authentication successful. Redirecting to your dashboard...</p>
            <Button href="/dashboard" variant="primary">Go to Dashboard</Button>
          </>
        )}
        {status === 'error' && (
          <>
            <div className="error-icon">✕</div>
            <h1>Authentication failed</h1>
            <p>No valid token received. Please try signing in again.</p>
            <Button href="/login" variant="primary">Back to Login</Button>
          </>
        )}
      </div>
    </div>
  );
}
