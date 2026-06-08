import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { getProfile } from '../../api/app';
import '../../styles/dashboard-layout.css';

export default function DashboardLayout() {
  const { token, user, setUser } = useAuth();

  useEffect(() => {
    if (token && !user) {
      getProfile(token)
        .then((res) => setUser(res.data))
        .catch(() => {});
    }
  }, [token, user, setUser]);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Outlet />
      </div>
    </div>
  );
}
