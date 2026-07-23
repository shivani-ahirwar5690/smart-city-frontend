import React from 'react'
import { Outlet, useNavigate } from "react-router";
import {
  FaCity,
  FaUserCircle,
  FaTachometerAlt,
  FaExclamationCircle,
  FaSignOutAlt,
} from "react-icons/fa";

const UserLayout = () => {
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

  <h1 className="text-2xl font-bold ">
    Smart City
  </h1>
</div>

          <ul className="space-y-3">
          
         
           <li onClick={() => navigate("/user")}
              className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer">
           <FaTachometerAlt className="text-xl" />
           <span>Dashboard</span>
           </li>

<li
  onClick={() => navigate("/user/new-complaints")}
  className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer"
>
  <FaExclamationCircle className="text-xl" />
  <span>Report New Complaint</span>
</li>
            <li onClick={() => navigate("/profile")}
              className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer">
              <FaUserCircle className="text-xl" />
               <span>Profile</span>
              </li>
         
          <li onClick={handleLogout}
             className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer">
             <FaSignOutAlt className="text-xl" />
            <span>Logout</span>
</li>
        </ul>
      </div>

     <div className='p-4 w-full'>
      <Outlet />
      </div>

    </div>
  )
}

export default UserLayout
