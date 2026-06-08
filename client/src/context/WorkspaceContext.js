import React, { createContext, useContext, useState, useCallback } from 'react';

const WorkspaceContext = createContext(null);
const WORKSPACE_KEY = 'ayd_active_workspace';
const TABLE_KEY = 'ayd_active_table';

export function WorkspaceProvider({ children }) {
  const [workspaces, setWorkspaces] = useState([]);
  const [activeWorkspace, setActiveWorkspaceState] = useState(() => {
    try {
      const stored = localStorage.getItem(WORKSPACE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [activeTable, setActiveTableState] = useState(() => {
    return localStorage.getItem(TABLE_KEY) || null;
  });
  const [tables, setTables] = useState([]);

  const setActiveWorkspace = useCallback((workspace) => {
    setActiveWorkspaceState(workspace);
    if (workspace) {
      localStorage.setItem(WORKSPACE_KEY, JSON.stringify(workspace));
    } else {
      localStorage.removeItem(WORKSPACE_KEY);
    }
    setActiveTableState(null);
    localStorage.removeItem(TABLE_KEY);
    setTables([]);
  }, []);

  const setActiveTable = useCallback((tableName) => {
    setActiveTableState(tableName);
    if (tableName) {
      localStorage.setItem(TABLE_KEY, tableName);
    } else {
      localStorage.removeItem(TABLE_KEY);
    }
  }, []);

  const clearWorkspace = useCallback(() => {
    setActiveWorkspace(null);
  }, [setActiveWorkspace]);

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        setWorkspaces,
        activeWorkspace,
        setActiveWorkspace,
        activeTable,
        setActiveTable,
        tables,
        setTables,
        clearWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within WorkspaceProvider');
  return ctx;
}
