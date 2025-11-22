import { Navigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

const RoleProtectedRoute = ({ roles, children }) => {
  const { isAuthenticated, role, loading } = useAuth();
  console.log(role, isAuthenticated, loading);

  if (loading) {
    return <div className="text-center py-10">Loading...</div>; 
  }

  if (!isAuthenticated) {
    console.log(isAuthenticated);
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(role)) {
    console.log(role, roles);
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleProtectedRoute;
