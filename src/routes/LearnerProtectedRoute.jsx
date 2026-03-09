
import { Navigate } from "react-router-dom";

const LearnerProtectedRoute = ({ children }) => {
    const token = sessionStorage.getItem("learnerToken");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default LearnerProtectedRoute;
