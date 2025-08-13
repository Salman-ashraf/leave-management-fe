/* eslint-disable @typescript-eslint/no-explicit-any */
import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from '../store/store';
import { JSX, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { logout } from '../features/auth/authSlice';

interface Props {
  children: JSX.Element;
  allowedRoles?: ('admin' | 'employee')[];
}

const isTokenExpired = (token: string) => {
  try {
    const decoded: any = jwtDecode(token);
    if (!decoded.exp) return true;
    return decoded.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

const ProtectedRoute = ({ children, allowedRoles }: Props) => {
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (auth.token && isTokenExpired(auth.token)) {
      dispatch(logout());
    }
  }, [auth.token, dispatch]);

  if (!auth.rehydrated) {
    return <div>Loading...</div>;
  }

  if (!auth.token || !auth.user) {
    return <Navigate to="/" />;
  }

  if (allowedRoles?.includes('admin') && !auth.user.isAdmin) {
    return <Navigate to="/employee" />;
  }

 

  return children;
};

export default ProtectedRoute;
