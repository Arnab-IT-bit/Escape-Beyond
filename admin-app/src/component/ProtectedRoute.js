import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {

    const token = localStorage.getItem("adminToken");

    const user = JSON.parse(localStorage.getItem("adminUser"));

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (user?.role !== "Admin" && user?.role != "Super admin" && user?.role != "Manager") {
        return <Navigate to="/login" replace />;
    }

    return children;
}