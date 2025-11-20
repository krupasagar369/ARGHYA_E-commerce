import React, { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: Array<'admin' | 'user'>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.replace(`/login?redirect=${encodeURIComponent(window.location.pathname)}`);
      } else if (roles && user && !roles.includes(user.role)) {
        router.replace(user.role === 'admin' ? '/admin/dashboard' : '/');
      }
      setChecked(true);
    }
  }, [isAuthenticated, isLoading, user, roles, router]);

  if (isLoading || !checked) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }
  if (!isAuthenticated) return null;
  if (roles && user && !roles.includes(user.role)) return null;
  return <>{children}</>;
};

export default ProtectedRoute;
