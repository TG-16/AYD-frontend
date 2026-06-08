import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getProfile } from '../api/app';
import { changePassword } from '../api/auth';
import { PASSWORD_REGEX } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import '../styles/settings.css';

export default function Settings() {
  const { token, user, setUser } = useAuth();
  const [profile, setProfile] = useState({ username: '', email: '' });
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({ username: user.username || '', email: user.email || '' });
    } else {
      getProfile(token)
        .then((res) => {
          setProfile(res.data);
          setUser(res.data);
        })
        .catch(() => {});
    }
  }, [token, user, setUser]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!PASSWORD_REGEX.test(newPassword)) {
      setError('New password must be at least 8 characters with letters and numbers.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await changePassword(oldPassword, newPassword, token);
      setMessage(res.message || 'Password updated successfully.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account and preferences</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {message && <Alert type="success" message={message} onClose={() => setMessage('')} />}

      <div className="settings-sections">
        <Card>
          <CardBody>
            <CardTitle>Profile</CardTitle>
            <div className="profile-form">
              <Input
                label="Username"
                value={profile.username}
                onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                disabled
                hint="Profile updates coming soon"
              />
              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled
              />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <CardTitle>Change Password</CardTitle>
            <form onSubmit={handlePasswordChange} className="password-form">
              <Input
                label="Current password"
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
              />
              <Input
                label="New password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <Input
                label="Confirm new password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <Button type="submit" variant="primary" loading={loading}>
                Update Password
              </Button>
            </form>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <CardTitle>Upgrade Plan</CardTitle>
            <p className="text-muted">Unlock more workspaces, requests, and premium features.</p>
            <Button href="/upgrade" variant="primary">View Plans</Button>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <CardTitle>Invoice History</CardTitle>
            <div className="invoice-placeholder">
              <p className="text-muted">No invoices yet.</p>
              <table className="invoice-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Plan</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="4" className="text-muted text-center">No billing history available</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
