import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';
import Loading from '../components/Loading';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, initializing } = useAuth();
  const location = useLocation();

  if (initializing) {
    return <Loading label="Checking your session..." className="py-24" />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
