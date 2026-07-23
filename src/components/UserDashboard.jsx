import { useEffect, useState } from "react";
import axios from "axios";
import {useNavigate } from "react-router";

const UserDashboard = () => {

  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  const token = sessionStorage.getItem("token");

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/complaints/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
           console.log(res.data);

      setComplaints(res.data);
      
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const total = complaints.length;
  const pending = complaints.filter(c => c.status === "pending").length;
  const active = complaints.filter(c => c.status === "active").length;
  const completed = complaints.filter(c => c.status === "completed").length;

  const handleNewComplaint = () => {
    navigate("/home/complaints");
  };

  const handleLogout = () => {
        localStorage.removeItem("token"); 
        alert("Logged out successfully");
       navigate("/home"); 
      };

  return (
    <div className="p-5 bg-gray-100 min-h-screen">

      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
  
      </div>
      
      <div className="grid grid-cols-4 gap-4 mb-6 mt-4">
        <div className="bg-white p-4 rounded shadow text-center">
          <h2>Total</h2>
          <p className="text-2xl font-bold">{total}</p>
        </div>

        <div className="bg-yellow-100 p-4 rounded shadow text-center">
          <h2>Pending</h2>
          <p className="text-2xl font-bold">{pending}</p>
        </div>
        
        <div className="bg-amber-100 p-4 rounded shadow text-center">
          <h2>Active</h2>
          <p className="text-2xl font-bold">{active}</p>
        </div>

        <div className="bg-green-100 p-4 rounded shadow text-center">
          <h2>Resolved</h2>
          <p className="text-2xl font-bold">{completed}</p>
        </div>
      </div>

      


      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">My Complaints</h2>

        {complaints.length === 0 ? (
          <p className="text-gray-500 text-center">
            No complaints found
          </p>
        ) : (
          <div className="space-y-3">
            {complaints.map((c) => (
              <div
                key={c._id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm text-gray-500">{c.location}</p>
                  {c.image && (
    
                <img src={c.image}  alt="complaint"
                    className="mt-2 w-32 h-20 object-cover rounded"/>
                     )}
                  <p className="text-xs text-gray-400">
                    Assigned: {c.assignedTo?.name || "Not Assigned"}
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className={`text-sm font-semibold ${
                      c.status === "pending"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {c.status}
                  </p>

                  <p className="text-xs text-gray-500">
                    Priority: {c.priority}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default UserDashboard;

