// import { Navigate } from "react-router";

// const ProtectedRoute = ({ children, allowedRole }) => {

//   const token = localStorage.getItem("token");
//   const role = localStorage.getItem("role");


//   if (!token) {
//     return <Navigate to="/auth/login" />;
//   }

 
//   if (allowedRole && role !== allowedRole) {
//     return <Navigate to="/home" />;
//   }

//   return children;
// };

// export default ProtectedRoute;


import React from "react";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children, allowedRole }) => {

  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  // If not logged in
  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  // If role does not match
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default ProtectedRoute;