import { useLocation, Navigate, Outlet } from "react-router-dom";
// Logic for protecting routes
const RequireAuth = () => {
    // const { auth } = useAuth();
    const location = useLocation();
    // return ( auth?.user ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace /> );
    return <Outlet />;
};
export default RequireAuth;
