
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PublicRoute() {
  const { isAuthenticated, isLoadingAuth } = useAuth();

  // Wait until JWT verification finishes
  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600 font-medium">
          Verifying authentication...
        </p>
      </div>
    );
  }

  // Redirect authenticated users to Dashboard
  return isAuthenticated ? (
    <Navigate to="/" replace />
  ) : (
    <Outlet />
  );
}

export default PublicRoute;
