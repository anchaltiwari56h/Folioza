
import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getCurrentUser } from "../services/api";

function ProtectedRoute() {
    const location = useLocation();

    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        let isMounted = true;

        const verifyUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                if (isMounted) {
                    setIsAuthenticated(false);
                }
                return;
            }

            try {
                await getCurrentUser();

                if (isMounted) {
                    setIsAuthenticated(true);
                }
            } catch {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                if (isMounted) {
                    setIsAuthenticated(false);
                }
            }
        };

        verifyUser();

        return () => {
            isMounted = false;
        };
    }, []);

    if (isAuthenticated === null) {
        return <div className="auth-loading">Checking authentication...</div>;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
