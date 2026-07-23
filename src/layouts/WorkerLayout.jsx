import React from "react";
import { Link, Outlet, useNavigate } from "react-router";
import {
  FaCity,
  FaUserCircle,
  FaTachometerAlt,
  FaSyncAlt,
  FaSignOutAlt,
} from "react-icons/fa";
const WorkerLayout = () => {
     const navigate = useNavigate();

    const handleLogout = () => {
    sessionStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/home");
  };
  return (
    <div className="flex min-h-screen bg-gray-100">
     
      <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-5">
        
       <div className="mb-10 flex items-center gap-3">

          <FaCity className="text-3xl text-cyan-400" />

          <h1 className="text-2xl font-bold">
            Smart City
          </h1>

        </div>

        {/* Menu */}
        <ul className="space-y-3">

          {/* Dashboard */}
          <li
            onClick={() => navigate("/worker")}
            className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer transition"
          >

            <FaTachometerAlt className="text-xl" />

            <span>Dashboard</span>

          </li>

          {/* Update Status */}
          <li
            onClick={() => navigate("/worker/worker-status")}
            className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer transition"
          >

            <FaSyncAlt className="text-xl" />

            <span>Update Status</span>

          </li>

          {/* Profile */}
          <li
            onClick={() => navigate("/worker/worker-profile")}
            className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer transition"
          >

            <FaUserCircle className="text-xl" />

            <span>Profile</span>

          </li>

          {/* Logout */}
          <li
            onClick={handleLogout}
            className="flex items-center gap-3 hover:bg-red-500/20 px-4 py-3 rounded-lg cursor-pointer transition"
          >

            <FaSignOutAlt className="text-xl" />

            <span>Logout</span>

          </li>

        </ul>

      </div>

      
      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default WorkerLayout;