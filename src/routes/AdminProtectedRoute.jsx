import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
    const token = sessionStorage.getItem("adminToken");

    if (!token || token === "null" || token === "undefined") {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default AdminProtectedRoute;
