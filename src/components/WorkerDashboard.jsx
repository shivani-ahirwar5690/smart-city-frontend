import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const WorkerDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const token = sessionStorage.getItem("token");

  const navigate = useNavigate();

  // Fetch Assigned Complaints
  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/complaints/assigned",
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

    const interval = setInterval(() => {
      fetchComplaints();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:3000/api/complaints/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchComplaints();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  // Dashboard Counts
  const total = complaints.length;
  const pending = complaints.filter(
    (c) => c.status === "pending"
  ).length;

  const active = complaints.filter(
    (c) => c.status === "active"
  ).length;

  const completed = complaints.filter(
    (c) => c.status === "completed"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Top Section */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Worker Dashboard
          </h1>

          <p className="text-gray-500">
            Manage assigned complaints
          </p>
        </div>

        <div className="flex items-center gap-4">

          {/* Profile */}
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow">

            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-10 h-10 rounded-full"
            />

            <div>
              <h2 className="font-semibold text-sm">
                Worker
              </h2>

              <p className="text-xs text-gray-500">
                City Staff
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow text-center">
          <h2 className="text-gray-500">Total</h2>

          <p className="text-3xl font-bold text-gray-800">
            {total}
          </p>
        </div>

        <div className="bg-yellow-100 p-5 rounded-2xl shadow text-center">
          <h2 className="text-yellow-700">Pending</h2>

          <p className="text-3xl font-bold text-yellow-700">
            {pending}
          </p>
        </div>

        <div className="bg-blue-100 p-5 rounded-2xl shadow text-center">
          <h2 className="text-blue-700">Active</h2>

          <p className="text-3xl font-bold text-blue-700">
            {active}
          </p>
        </div>

        <div className="bg-green-100 p-5 rounded-2xl shadow text-center">
          <h2 className="text-green-700">Completed</h2>

          <p className="text-3xl font-bold text-green-700">
            {completed}
          </p>
        </div>

      </div>

      {/* Complaint Table */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <h1 className="text-2xl font-bold text-gray-800">
          My Tasks
        </h1>

        <p className="text-gray-500 mb-6">
          Complaints assigned to you
        </p>

        {complaints.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No assigned complaints
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b text-left text-gray-600">
                  <th className="py-3">Issue</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Image</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((c) => (
                  <tr
                    key={c._id}
                    className="border-b hover:bg-gray-50"
                  >

                    {/* Issue */}
                    <td className="py-4">
                      <div>
                        <h2 className="font-semibold text-blue-600">
                          {c.title}
                        </h2>

                        <p className="text-sm text-gray-500">
                          {c.description}
                        </p>
                      </div>
                    </td>

                    {/* Location */}
                    <td>{c.location}</td>

                    {/* Status */}
                    <td>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          c.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : c.status === "active"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {c.status}
                      </span>
                    </td>

                    {/* Priority */}
                    <td>
                      <span className="capitalize">
                        {c.priority}
                      </span>
                    </td>

                    {/* Image */}
                    <td>
                      {c.image ? (
                        <img src={c.image}  alt="complaint"
                            className="mt-2 w-32 h-20 object-cover rounded"/>
                      ) : (
                        <p className="text-sm text-gray-400">
                          No Image
                        </p>
                      )}
                    </td>
                     <td>
                   <button onClick={()=>navigate("/worker/worker-status")}
                   className="border border-blue-500 text-blue-600 px-4 py-1 rounded-lg hover:bg-blue-50">
                   Update
                  </button>
                 </td>
               
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerDashboard;