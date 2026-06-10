import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useUserContext } from "../context/userContext";
import ROUTES from "../utills/routesConstant";

interface ProtectedRouteProps {
    element: ReactNode;
}

export const ProtectedRoute = ({ element }: ProtectedRouteProps) => {
    const location = useLocation();
    const { isAuthenticated } = useUserContext();

    if (!isAuthenticated) {
        return (
            <Navigate
                to={ROUTES.LOGIN}
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    return <>{element}</>;
};
