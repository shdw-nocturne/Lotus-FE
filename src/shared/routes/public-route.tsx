import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth-store';

interface PublicRouteProps {
  children: React.ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const { isAuthenticated, user } = useAuthStore();

  if (isAuthenticated && user) {
    const redirectPath = user.role === 'USER' ? '/jobs' : '/recruiter';
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};
