// routes/PublicRoute.tsx
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from '../store/store';
import { JSX } from 'react';

interface Props {
  children: JSX.Element;
}

const PublicRoute = ({ children }: Props) => {
  const { token, user, rehydrated } = useSelector((state: RootState) => state.auth);

  if (!rehydrated) {
    return <div>Loading...</div>; // or loading spinner
  }

  if (token && user) {
    return user.isAdmin ? <Navigate to="/admin" /> : <Navigate to="/employee" />;
  }

  return children;
};

export default PublicRoute;
