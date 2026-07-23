import { Outlet, useNavigate } from "react-router";
import {
  FaCity,
  FaTachometerAlt,
  FaSignOutAlt,
   FaClipboardList,
  FaUserCheck,
  FaSyncAlt,
} from "react-icons/fa";
const AdminLayout = () => {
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
          <ul className="space-y-3">
            
            
         
            <li onClick={() => navigate("/admin")}
            className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer">
             <FaTachometerAlt className="text-xl" />
             <span>Dashboard</span>
            </li>
          
          <li
  onClick={() => navigate("/admin/admin-complaints")}
  className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer"
>
  <FaClipboardList className="text-xl" />
  <span>All Complaints</span>
</li>

<li
  onClick={() => navigate("/admin/assign-complaints")}
  className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer"
>
  <FaUserCheck className="text-xl" />
  <span>Assign Complaints</span>
</li>

<li
  onClick={() => navigate("/admin/admin-status")}
  className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer"
>
  <FaSyncAlt className="text-xl" />
  <span>Update Status</span>
</li>
          
             
         
            <li onClick={handleLogout}
            className="flex items-center gap-3 hover:bg-white/10 px-4 py-3 rounded-lg cursor-pointer">
               <FaSignOutAlt className="text-xl" />
                          <span>Logout</span>
            </li>
          
        </ul>
      </div>

     {/* <div className='flex'>

       <div className='w-50 h-screen bg-blue-950 text-white p-4 flex flex-col gap-10 items-center'>
         <h2 className='text-2xl'>Smart<br/>City</h2>

        <div className='flex flex-col gap-2 cursor-pointer'>
          <h4 onClick={() => navigate("/admin")}>Dashboard</h4>
           <h4 onClick={() => navigate("/admin/admin-complaints")}>Complaints</h4>
           <h4 onClick={()=> navigate("/admin/assign-complaints")}>Assign Complaints</h4>
           <h4>Setting</h4>
           <h4 onClick={handleLogout}>Logout</h4>
           </div>
       </div> */}

      <div className='p-4 w-full'>
        <Outlet />  
      </div>

    </div>
  );
};


export default AdminLayout;