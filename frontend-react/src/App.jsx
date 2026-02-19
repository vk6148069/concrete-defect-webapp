import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* AUTH */
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

/* PAGES */
import Dashboard from "./pages/Dashboard";
import NewInspection from "./pages/NewInspection";
import InspectionCamera from "./pages/InspectionCamera";
import InspectionProgress from "./pages/InspectionProgress";
import InspectionAnalysis from "./pages/InspectionAnalysis";
import ReportPreview from "./pages/ReportPreview";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= DEFAULT ================= */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ================= LOGIN ================= */}
        <Route path="/login" element={<Login />} />

        {/* ================= DASHBOARD ================= */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= INSPECTION FLOW ================= */}
        <Route
          path="/inspection/new"
          element={
            <ProtectedRoute>
              <NewInspection />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inspection/camera"
          element={
            <ProtectedRoute>
              <InspectionCamera />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inspection/progress"
          element={
            <ProtectedRoute>
              <InspectionProgress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inspection/analysis"
          element={
            <ProtectedRoute>
              <InspectionAnalysis />
            </ProtectedRoute>
          }
        />

        {/* ================= REPORT ================= */}
        <Route
          path="/report/preview"
          element={
            <ProtectedRoute>
              <ReportPreview />
            </ProtectedRoute>
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
