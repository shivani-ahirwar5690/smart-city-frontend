import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  const token = sessionStorage.getItem("token");

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/complaints",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setComplaints(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="p-4 w-full">
      <h1 className="text-2xl font-bold mb-4">All Complaints</h1>

      {complaints.length === 0 ? (
        <p className="text-gray-500">No complaints found</p>
      ) : (
        <div className="space-y-3">
          {complaints.map((c) => (
            <div
              key={c._id}
              className="flex justify-between items-center bg-white p-3 rounded shadow"
            >
              {/* LEFT */}
              <div className="flex">
                {/* <img
                  src={
                    c.image
                      ? `http://localhost:3000/uploads/${c.image}`
                      : "https://via.placeholder.com/100"
                  }
                  alt=""
                  className="w-20 h-16 rounded object-cover"
                /> */}

                 <img src={c.image}  alt="complaint"
                    className="mt-2 w-32 h-20 object-cover rounded"/>
                <div className="ml-3">
                  <h3 className="font-semibold">{c.category}</h3>
                  <p className="text-sm text-gray-500">{c.location}</p>
                  <p className="text-xs text-gray-400">
                    Priority: {c.priority}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="text-right">
                <p
                  className={`font-semibold ${
                    c.status === "pending"
                      ? "text-yellow-600"
                      : c.status === "active"
                      ? "text-blue-600"
                      : "text-green-600"
                  }`}
                >
                  {c.status}
                </p>

                <p className="text-xs text-gray-400">
                  {c.assignedTo?.name || "Not Assigned"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminComplaints;