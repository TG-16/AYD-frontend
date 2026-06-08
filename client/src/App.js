import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import AuthLayout from "./components/layout/AuthLayout";
import DashboardLayout from "./components/layout/DashboardLayout";
import ProtectedRoute from "./components/routing/ProtectedRoute";
import WorkspaceRoute from "./components/routing/WorkspaceRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthSuccess from "./pages/AuthSuccess";
import ResetPassword from "./pages/ResetPassword";
import Pricing from "./pages/Pricing";
import Docs from "./pages/Docs";
import Dashboard from "./pages/Dashboard";
import Workspaces from "./pages/Workspaces";
import Tables from "./pages/Tables";
import InsertData from "./pages/InsertData";
import ReadData from "./pages/ReadData";
import GlobalSearch from "./pages/GlobalSearch";
import ApiKeys from "./pages/ApiKeys";
import Settings from "./pages/Settings";
import Upgrade from "./pages/Upgrade";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/docs/:docSlug" element={<Docs />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/auth-success" element={<AuthSuccess />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workspaces" element={<Workspaces />} />
        <Route path="/api-keys" element={<ApiKeys />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/upgrade" element={<Upgrade />} />

        <Route
          path="/tables"
          element={
            <WorkspaceRoute>
              <Tables />
            </WorkspaceRoute>
          }
        />
        <Route
          path="/insert-data"
          element={
            <WorkspaceRoute>
              <InsertData />
            </WorkspaceRoute>
          }
        />
        <Route
          path="/read-data"
          element={
            <WorkspaceRoute>
              <ReadData />
            </WorkspaceRoute>
          }
        />
        <Route
          path="/global-search"
          element={
            <WorkspaceRoute>
              <GlobalSearch />
            </WorkspaceRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
