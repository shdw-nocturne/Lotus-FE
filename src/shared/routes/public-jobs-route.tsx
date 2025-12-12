import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth-store";

interface PublicJobsRouteProps {
  children: React.ReactNode;
}

export const PublicJobsRoute = ({ children }: PublicJobsRouteProps) => {
  const { user } = useAuthStore();

  // If user is a recruiter, redirect them to their dashboard
  if (user?.role === "RECRUITER") {
    return <Navigate to="/recruiter" replace />;
  }

  // Allow unauthenticated users and users with role "USER"
  return <>{children}</>;
};
