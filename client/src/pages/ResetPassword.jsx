import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { forgotPassword, resetPassword } from '../api/auth';
import { PASSWORD_REGEX } from '../utils/helpers';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import '../styles/auth.css';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const tokenFromUrl = searchParams.get('token');

  const [mode, setMode] = useState(tokenFromUrl ? 'reset' : 'forgot');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgot = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      setMessage(
        typeof res.message === 'string'
          ? res.message
          : 'If the account exists, a reset link has been sent to your email.'
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!PASSWORD_REGEX.test(newPassword)) {
      setError('Password must be at least 8 characters with letters and numbers.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await resetPassword(newPassword, tokenFromUrl);
      setMessage(typeof res.message === 'string' ? res.message : 'Password reset successfully!');
      setMode('done');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="auth-brand">
            <span className="brand-icon">◆</span> AYD
          </Link>
          <h1>{mode === 'forgot' ? 'Reset your password' : mode === 'reset' ? 'Set new password' : 'All done!'}</h1>
          <p>
            {mode === 'forgot' && 'Enter your email and we\'ll send you a reset link.'}
            {mode === 'reset' && 'Choose a strong new password for your account.'}
            {mode === 'done' && 'Your password has been updated.'}
          </p>
        </div>

        {error && <Alert type="error" message={error} />}
        {message && <Alert type="success" message={message} />}

        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="auth-form">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
            <Button type="submit" variant="primary" loading={loading} className="auth-submit">
              Send reset link
            </Button>
          </form>
        )}

        {mode === 'reset' && (
          <form onSubmit={handleReset} className="auth-form">
            <Input
              label="New password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <Input
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <Button type="submit" variant="primary" loading={loading} className="auth-submit">
              Reset password
            </Button>
          </form>
        )}

        {mode === 'done' && (
          <Button href="/login" variant="primary" className="auth-submit">
            Sign in
          </Button>
        )}

        <p className="auth-footer">
          <Link to="/login">← Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
