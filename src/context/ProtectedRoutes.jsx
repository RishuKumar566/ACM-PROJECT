import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { EventContext } from '../context/Context';

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(EventContext);

  if (!token) {
    // Not logged in → redirect to login
    return <Navigate to="/login" />;
  }

  // Logged in → render the children (i.e., protected page)
  return children;
};

export default ProtectedRoute;
