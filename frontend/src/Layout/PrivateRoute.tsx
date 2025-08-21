import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  const user = JSON.stringify(localStorage.getItem('authUser'));
  const {name}:any =user
  return name ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
