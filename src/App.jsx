import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "./components/layout/ErrorBoundary";
import NotFound from "./pages/NotFound";
import Site from "./Site";

const AdminApp = lazy(() => import("./admin/AdminApp"));

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Site />} />
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={<div className="min-h-svh bg-ink" />}>
                <AdminApp />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}