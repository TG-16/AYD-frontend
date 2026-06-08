import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { stripWorkspaceSuffix } from '../../utils/helpers';
import * as Icons from '../ui/Icons';
import '../../styles/sidebar.css';

export default function Sidebar() {
  const { logout, user } = useAuth();
  const { activeWorkspace, clearWorkspace } = useWorkspace();
  const navigate = useNavigate();

  const handleClearWorkspace = () => {
    clearWorkspace();
    navigate('/workspaces');
  };

  const displayName = activeWorkspace
    ? stripWorkspaceSuffix(activeWorkspace.workspace_name)
    : null;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <NavLink to="/dashboard" className="sidebar-brand">
          <span className="brand-icon"><Icons.Logo size={24} /></span>
          <span>AYD</span>
        </NavLink>
      </div>

      {activeWorkspace && (
        <div className="sidebar-workspace">
          <span className="sidebar-workspace-label">Active workspace</span>
          <span className="sidebar-workspace-name">{displayName}</span>
          <button className="sidebar-workspace-clear" onClick={handleClearWorkspace}>
            Switch
          </button>
        </div>
      )}

      <nav className="sidebar-nav">
        <span className="sidebar-section">Platform</span>
        <NavLink to="/dashboard" className="sidebar-link">
          <span className="sidebar-icon"><Icons.Dashboard size={18} /></span> Dashboard
        </NavLink>
        <NavLink to="/workspaces" className="sidebar-link">
          <span className="sidebar-icon"><Icons.Workspaces size={18} /></span> Workspaces
        </NavLink>
        <NavLink to="/api-keys" className="sidebar-link">
          <span className="sidebar-icon"><Icons.ApiKeys size={18} /></span> API Keys
        </NavLink>
        <NavLink to="/settings" className="sidebar-link">
          <span className="sidebar-icon"><Icons.Settings size={18} /></span> Settings
        </NavLink>
        <NavLink to="/upgrade" className="sidebar-link sidebar-link-accent">
          <span className="sidebar-icon"><Icons.Upgrade size={18} /></span> Upgrade
        </NavLink>

        {activeWorkspace && (
          <>
            <span className="sidebar-section">Workspace</span>
            <NavLink to="/global-search" className="sidebar-link sidebar-link-featured">
              <span className="sidebar-icon"><Icons.Search size={18} /></span> Global Search
            </NavLink>
            <NavLink to="/tables" className="sidebar-link">
              <span className="sidebar-icon"><Icons.Tables size={18} /></span> Tables
            </NavLink>
            <NavLink to="/insert-data" className="sidebar-link">
              <span className="sidebar-icon"><Icons.Plus size={18} /></span> Insert Data
            </NavLink>
            <NavLink to="/read-data" className="sidebar-link">
              <span className="sidebar-icon"><Icons.ReadData size={18} /></span> Read Data
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        {user && <span className="sidebar-user">{user.username || user.email}</span>}
        <button className="sidebar-logout" onClick={logout}>
          <Icons.LogOut size={16} /> Log out
        </button>
      </div>
    </aside>
  );
}
