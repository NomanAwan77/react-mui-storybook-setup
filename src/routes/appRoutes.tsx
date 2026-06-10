import { Routes, Route, Navigate } from "react-router-dom";
import ROUTES from "../utills/routesConstant";
import DashboardLayout from "../Layout/Dashboard/DashboardLayout";
import LoginPage from "../pages/login";
import DashboardPage from "../pages/dashboard";
import { ProtectedRoute } from "./protectedRoutes";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute
            element={
              <DashboardLayout>
                <DashboardPage />
              </DashboardLayout>
            }
          />
        }
      />
      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  );
}
