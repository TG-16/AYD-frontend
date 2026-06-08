import React from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import EmptyState from '../ui/EmptyState';
import * as Icons from '../ui/Icons';

export default function WorkspaceRoute({ children }) {
  const { activeWorkspace } = useWorkspace();

  if (!activeWorkspace) {
    return (
      <div className="page-content">
        <EmptyState
          icon={<Icons.Workspaces />}
          title="No workspace selected"
          description="Select or create a workspace to access this feature."
          actionLabel="Go to Workspaces"
          actionHref="/workspaces"
        />
      </div>
    );
  }

  return children;
}
