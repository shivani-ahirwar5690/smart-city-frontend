import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminStatus = () => {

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

  // Counts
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

    <div className="p-6 bg-gray-100 min-h-screen">

      {/* Heading */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          Admin Status Dashboard
        </h1>

        <p className="text-gray-500">
          Manage all complaints status
        </p>

      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow">
          <h2 className="text-gray-500">Total Complaints</h2>
          <p className="text-3xl font-bold mt-2">{total}</p>
        </div>

        <div className="bg-yellow-100 p-5 rounded-2xl shadow">
          <h2 className="text-yellow-700">Pending</h2>
          <p className="text-3xl font-bold mt-2">{pending}</p>
        </div>

        <div className="bg-blue-100 p-5 rounded-2xl shadow">
          <h2 className="text-blue-700">Active</h2>
          <p className="text-3xl font-bold mt-2">{active}</p>
        </div>

        <div className="bg-green-100 p-5 rounded-2xl shadow">
          <h2 className="text-green-700">Completed</h2>
          <p className="text-3xl font-bold mt-2">{completed}</p>
        </div>

      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <div className="p-5 border-b">

          <h2 className="text-xl font-semibold">
            All Complaints
          </h2>

        </div>

        {complaints.length === 0 ? (

          <p className="text-center py-10 text-gray-500">
            No Complaints Found
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-gray-100">

                <tr className="text-left text-gray-600">

                  <th className="p-4">Issue</th>
                  <th className="p-4">User</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Image</th>
                  <th className="p-4">Actions</th>

                </tr>

              </thead>

              <tbody>

                {complaints.map((c) => (

                  <tr
                    key={c._id}
                    className="border-b hover:bg-gray-50"
                  >

                    {/* Issue */}
                    <td className="p-4">

                      <h2 className="font-semibold text-gray-800">
                        {c.title}
                      </h2>

                      <p className="text-sm text-gray-500">
                        {c.description}
                      </p>

                    </td>

                    {/* User */}
                    <td className="p-4">
                      {c.user?.name || "Unknown"}
                    </td>

                    {/* Location */}
                    <td className="p-4">
                      {c.location}
                    </td>

                    {/* Priority */}
                    <td className="p-4 capitalize">
                      {c.priority}
                    </td>

                    {/* Status */}
                    <td className="p-4">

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

                    {/* Image */}
                    <td className="p-4">

                      {c.image ? (

                       <img src={c.image}  alt="complaint"
                    className="mt-2 w-32 h-20 object-cover rounded"/>

                      ) : (

                        <p className="text-sm text-gray-400">
                          No Image
                        </p>

                      )}

                    </td>

                    {/* Actions */}
                    <td className="p-4">

                      <div className="flex flex-wrap gap-2">

                        <button
                          onClick={() =>
                            updateStatus(c._id, "pending")
                          }
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          Pending
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(c._id, "active")
                          }
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          Active
                        </button>

                        <button
                          onClick={() =>
                            updateStatus(c._id, "completed")
                          }
                          className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm"
                        >
                          Completed
                        </button>

                      </div>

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

export default AdminStatus;