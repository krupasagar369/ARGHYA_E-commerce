import React, { ReactNode } from 'react';
import ProtectedRoute from './ProtectedRoute';

interface UserRouteProps {
  children: ReactNode;
}

const UserRoute: React.FC<UserRouteProps> = ({ children }) => (
  <ProtectedRoute roles={['user']}>
    {children}
  </ProtectedRoute>
);

export default UserRoute;
