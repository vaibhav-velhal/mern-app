import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {

    const { token, user } = useAuth();

    // Check authentication
    if (!token || !user) {
        return <Navigate to="/" replace />;
    }

    // Check authorization
    if (
        token &&
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/home" replace />;
    }

    return children;
}

export default ProtectedRoute;