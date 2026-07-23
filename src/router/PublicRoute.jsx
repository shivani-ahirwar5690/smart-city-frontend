import { Navigate } from "react-router";

const PublicRoute = ({ children }) => {

  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  if (token) {

    if (role === "admin") {
      return <Navigate to="/admin" replace />;
    }

    if (role === "worker") {
      return <Navigate to="/worker" replace />;
    }

    if (role === "user") {
      return <Navigate to="/user" replace />;
    }
  }

  return children;
};

export default PublicRoute;