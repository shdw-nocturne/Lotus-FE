import { Navigate } from "react-router-dom";
import type { UserRole } from "../../store/auth-store";
import { useAuthStore } from "../../store/auth-store";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export const ProtectedRoute = ({
  children,
  allowedRoles,
}: ProtectedRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || !user) {
    const signInPath = allowedRoles.includes('RECRUITER') ? '/recruiter/sign-in' : '/sign-in';
    return <Navigate to={signInPath} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};
