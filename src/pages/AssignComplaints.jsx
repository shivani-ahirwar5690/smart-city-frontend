import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedWorker, setSelectedWorker] = useState({});

  const token = sessionStorage.getItem("token");

  // ✅ fetch complaints
  const fetchComplaints = async () => {
    const res = await axios.get("http://localhost:3000/api/complaints", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setComplaints(res.data);
  };


    const fetchWorkers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/worker/workers",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setWorkers(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };


  useEffect(() => {
    fetchComplaints();
    fetchWorkers();
  }, []);

  // ✅ handle dropdown change
  const handleSelect = (complaintId, workerId) => {
    setSelectedWorker({
      ...selectedWorker,
      [complaintId]: workerId
    });
  };

  // ✅ assign worker
  const handleAssign = async (complaintId) => {
    try {
      await axios.put(
        `http://localhost:3000/api/complaints/assign/${complaintId}`,
        { workerId: selectedWorker[complaintId] },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Worker Assigned ✅");
      fetchComplaints(); // refresh
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div className="p-4 w-full">
      <h1 className="text-2xl font-bold mb-4">All Complaints</h1>

      <div className="space-y-3">
        {complaints.map((c) => (
          <div
            key={c._id}
            className="flex justify-between items-center bg-white p-3 rounded shadow"
          >
        
            {/* <div>
              <h3 className="font-semibold">{c.category}</h3>
              <p className="text-sm text-gray-500">{c.location}</p>
              <p className="text-xs text-gray-400">
                Status: {c.status}
              </p>
            </div> */}
             <div className="flex">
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
            <div className="flex gap-2 items-center">

              {/* Dropdown */}
              <select 
              disabled={c.assignedTo}
              value={selectedWorker[c._id] || c.assignedTo?._id || ""}
              onChange={(e) => handleSelect(c._id, e.target.value)}
              className="border p-1 rounded">
              <option value="">Select Worker</option>
              {workers.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name} ({w.workerDetails?.department})
               </option>
               ))}
               </select>

              {/* Assign Button */}
              <button
                    disabled={c.assignedTo}
                    onClick={() => handleAssign(c._id)}
                    className={`px-3 py-1 rounded text-white ${
                   c.assignedTo ? "bg-gray-400" : "bg-blue-600"
                 }`}>
                 {c.assignedTo ? "Assigned" : "Assign"}
                  </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminComplaints;