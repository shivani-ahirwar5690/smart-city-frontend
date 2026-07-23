import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import Homelayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Features from "../pages/Features";
import Complaints from "../pages/Complaints";
import ContactUs from "../pages/ContactUs";
import UserDashboard from "../components/UserDashboard";
import AdminDashboard from "../components/AdminDashboard";
import WorkerDashboard from "../components/WorkerDashboard";
import AuthLayout from "../layouts/AuthLayout";
import Register from "../components/Register";
import Login from "../components/Login";
import ProtectedRoute from "../router/ProtectedRoute";
import PublicRoute from "../router/PublicRoute";

import AdminComplaints from "../pages/AdminComplaints";
import AssignComplaints from "../pages/AssignComplaints";
import AdminLayout from "../layouts/AdminLayout";

import WorkerLayout from "../layouts/WorkerLayout";
import UserLayout from "../layouts/UserLayout";

import UserComplaints from "../pages/UserComplaints";
import ReportComplaints from "../pages/ReportComplaints";
import WorkerProfile from "../components/WorkerProfile";
import UserProfile from "../components/UserProfile";
import WorkerTask from "../components/WorkerTask";
import WorkerStatus from "../components/WorkerStatus";
import AdminStatus from "../components/AdminStatus";

const AppRouter = () => {

  const router = createBrowserRouter([

    {
      path: "/",
      element: <Navigate to="/home" />
    },

    // PUBLIC ROUTES
    {
      path: "/home",
      element: <Homelayout />,
      children: [
        { path: "", element: <Home /> },
        { path: "features", element: <Features /> },
        { path: "complaints", element: <Complaints /> },
        { path: "contact-us", element: <ContactUs /> }
      ],
    },

    // USER PROTECTED
    {
      path: "/user",
      element: (
        <ProtectedRoute allowedRole="user">
          <UserLayout />
        </ProtectedRoute>
      ),
      children: [
        { path: "", element: <UserDashboard /> },
        { path: "user-complaints", element: <UserComplaints /> },
        { path: "new-complaints", element: <ReportComplaints /> },
        { path: "user-profile", element: <UserProfile /> }
      ]
    },

    // ADMIN PROTECTED
    {
      path: "/admin",
      element: (
        <ProtectedRoute allowedRole="admin">
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { path: "", element: <AdminDashboard /> },
        { path: "admin-complaints", element: <AdminComplaints /> },
        { path: "assign-complaints", element: <AssignComplaints /> },
        { path: "admin-status", element: <AdminStatus /> },
      ]
    },

    // WORKER PROTECTED
    {
      path: "/worker",
      element: (
        <ProtectedRoute allowedRole="worker">
          <WorkerLayout />
        </ProtectedRoute>
      ),
      children: [
        { path: "", element: <WorkerDashboard /> },
        { path: "worker-task", element: <WorkerTask /> },
        { path: "worker-profile", element: <WorkerProfile /> },
        { path: "worker-status", element: <WorkerStatus /> }
      ]
    },

    // AUTH ROUTES
    {
      path: "/auth",
      element: (
        <PublicRoute>
          <AuthLayout />
        </PublicRoute>
      ),
      children: [
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> }
      ]
    }

  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;