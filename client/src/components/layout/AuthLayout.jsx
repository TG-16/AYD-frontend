import React from "react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <main className="auth-main">
        <Outlet />
      </main>
    </div>
  );
}
