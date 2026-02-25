import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../shared/hooks';
import { useGetMeQuery } from '../features/auth/authApi';
import { useAppDispatch } from './store/hooks';
import { selectToken, selectIsInitialized, setUser, setInitialized } from '../features/auth/authSlice';
import { useAppSelector } from './store/hooks';
import { Spinner } from '../shared/ui';

const ProtectedRoute: React.FC = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector(selectToken);
  const isInitialized = useAppSelector(selectIsInitialized);
  const { isAuthenticated } = useAuth();

  const { data, isLoading } = useGetMeQuery(undefined, {
    skip: !token || isInitialized,
  });

  React.useEffect(() => {
    if (data) {
      dispatch(setUser(data));
    }
  }, [data, dispatch]);

  React.useEffect(() => {
    if (!token) {
      dispatch(setInitialized());
    }
  }, [token, dispatch]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading && !isInitialized) {
    return <Spinner />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
