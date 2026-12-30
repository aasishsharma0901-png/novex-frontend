import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthProvider from "./AuthProvider";
import RequireAuth from "./RequireAuth";
import Login from "./Login";
import Dashboard from "./Dashboard";

export default function AdminApp() {
  // Keep admin pages out of search engines
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Admin | NOVEX DIGITAL";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      meta.remove();
      document.title = previousTitle;
    };
  }, []);

  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route index element={<Dashboard />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AuthProvider>
  );
}