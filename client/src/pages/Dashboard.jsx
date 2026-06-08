import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { getDashboard, getWorkspaces } from '../api/app';
import { stripWorkspaceSuffix } from '../utils/helpers';
import Gauge from '../components/ui/Gauge';
import ProgressBar from '../components/ui/ProgressBar';
import Card, { CardBody, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import EmptyState from '../components/ui/EmptyState';
import Alert from '../components/ui/Alert';
import * as Icons from '../components/ui/Icons';
import '../styles/dashboard.css';

const WORKSPACE_LIMIT = 5;
const REQUEST_LIMIT = 10000;

export default function Dashboard() {
  const { token } = useAuth();
  const { setWorkspaces, setActiveWorkspace } = useWorkspace();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [workspaceList, setWorkspaceList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [dashRes, wsRes] = await Promise.all([
          getDashboard(token),
          getWorkspaces(token),
        ]);
        setStats(dashRes.data);
        setWorkspaceList(wsRes.data || []);
        setWorkspaces(wsRes.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [token, setWorkspaces]);

  const handleManage = (ws) => {
    setActiveWorkspace(ws);
    navigate('/tables');
  };

  if (loading) {
    return (
      <div className="page-content page-loading">
        <LoadingSpinner size="lg" label="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your AYD platform usage</p>
      </div>

      {error && <Alert type="error" message={error} />}

      {stats && (
        <div className="stats-row">
          <Card glow className="stat-card-item">
            <CardBody>
              <CardTitle><Icons.Tables size={16} /> Storage Used</CardTitle>
              <Gauge value={stats.storageUsedGB || 0} max={10} label="of 10 GB" />
            </CardBody>
          </Card>

          <Card className="stat-card-item">
            <CardBody>
              <CardTitle><Icons.Workspaces size={16} /> Workspaces</CardTitle>
              <div className="stat-big-number">
                {stats.workspacesCreated || 0}
                <span className="stat-limit">/ {WORKSPACE_LIMIT}</span>
              </div>
              <div className="stat-bar-mini">
                <div
                  className="stat-bar-fill"
                  style={{ width: `${((stats.workspacesCreated || 0) / WORKSPACE_LIMIT) * 100}%` }}
                />
              </div>
            </CardBody>
          </Card>

          <Card className="stat-card-item">
            <CardBody>
              <CardTitle><Icons.ApiKeys size={16} /> API Keys</CardTitle>
              <div className="stat-big-number">{stats.apiKeysGenerated || 0}</div>
              <Link to="/api-keys" className="stat-link">Manage keys <Icons.ChevronRight size={12} /></Link>
            </CardBody>
          </Card>

          <Card className="stat-card-item">
            <CardBody>
              <CardTitle><Icons.Dashboard size={16} /> Requests This Month</CardTitle>
              <ProgressBar
                value={stats.requestsThisMonth || 0}
                max={REQUEST_LIMIT}
                showPercent
              />
            </CardBody>
          </Card>
        </div>
      )}

      <section className="dashboard-section">
        <div className="section-header">
          <h2>Your Workspaces</h2>
          <Button href="/workspaces" variant="outline" size="sm">View all</Button>
        </div>

        {workspaceList.length === 0 ? (
          <EmptyState
            icon={<Icons.Workspaces />}
            title="No workspaces yet"
            description="Create your first workspace to start building databases and running hybrid search."
            actionLabel="Create Workspace"
            actionHref="/workspaces"
          />
        ) : (
          <div className="workspace-grid">
            {workspaceList.map((ws) => (
              <Card key={ws.workspace_id} className="workspace-card">
                <CardBody>
                  <h3>{stripWorkspaceSuffix(ws.workspace_name)}</h3>
                  <code className="workspace-id">{ws.workspace_id}</code>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleManage(ws)}
                    className="workspace-manage-btn"
                  >
                    Manage
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
