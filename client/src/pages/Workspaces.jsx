import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { getWorkspaces } from '../api/app';
import { createWorkspace } from '../api/crud';
import { stripWorkspaceSuffix } from '../utils/helpers';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/dashboard.css';

export default function Workspaces() {
  const { token } = useAuth();
  const { workspaces, setWorkspaces, setActiveWorkspace, activeWorkspace } = useWorkspace();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    getWorkspaces(token)
      .then((res) => setWorkspaces(res.data || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token, setWorkspaces]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setCreating(true);
    setError('');
    setSuccess('');
    try {
      const res = await createWorkspace(name.trim(), token);
      const workspaceId = res.message?.workspaceId;
      setSuccess('Workspace created successfully!');
      setName('');
      const wsRes = await getWorkspaces(token);
      setWorkspaces(wsRes.data || []);
      if (workspaceId) {
        const newWs = wsRes.data?.find((w) => w.workspace_id === workspaceId);
        if (newWs) {
          setActiveWorkspace(newWs);
          navigate('/tables');
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleSelect = (ws) => {
    setActiveWorkspace(ws);
    navigate('/tables');
  };

  if (loading) {
    return (
      <div className="page-content page-loading">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Workspaces</h1>
        <p>Isolated database environments for your projects</p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="workspaces-layout">
        <Card className="create-workspace-card">
          <CardBody>
            <CardTitle><Icons.Plus size={16} /> Create Workspace</CardTitle>
            <form onSubmit={handleCreate} className="create-form">
              <Input
                label="Workspace name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="my_app"
                hint="Letters, numbers, and underscores only"
              />
              <Button type="submit" variant="primary" loading={creating}>
                Create Workspace
              </Button>
            </form>
          </CardBody>
        </Card>

        <div className="workspaces-list-section">
          <h2>Existing Workspaces ({workspaces.length})</h2>
          {workspaces.length === 0 ? (
            <EmptyState
              icon={<Icons.Workspaces />}
              title="No workspaces"
              description="Create your first workspace to get started."
            />
          ) : (
            <div className="workspace-grid">
              {workspaces.map((ws) => (
                <Card
                  key={ws.workspace_id}
                  className={`workspace-card ${activeWorkspace?.workspace_id === ws.workspace_id ? 'active' : ''}`}
                >
                  <CardBody>
                    <h3>{stripWorkspaceSuffix(ws.workspace_name)}</h3>
                    <code className="workspace-id">{ws.workspace_id}</code>
                    <div className="workspace-actions">
                      <Button
                        variant={activeWorkspace?.workspace_id === ws.workspace_id ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => handleSelect(ws)}
                      >
                        {activeWorkspace?.workspace_id === ws.workspace_id ? 'Active' : 'Select'}
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
