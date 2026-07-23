import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
const WorkerStatus = () => {
   const [complaints, setComplaints] = useState([]);
   const token = sessionStorage.getItem("token");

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
    <div>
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

                        {/* <p className="text-sm text-gray-500">
                          {c.description}
                        </p> */}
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
                        <img
                          src={`http://localhost:3000/uploads/${c.image}`}
                          alt="complaint"
                          className="w-20 h-16 object-cover rounded-lg mt-1 mb-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-400">
                          No Image
                        </p>
                      )}
                    </td>
                     <td>
                      <div className="flex flex-col gap-2">

                        {c.status !== "completed" && (
                          <div className='flex gap-2 '>
                            <button
                              onClick={() =>
                                updateStatus(c._id, "pending")
                              }
                              className="bg-yellow-500 text-white  rounded-lg hover:bg-yellow-600 py-1 px-2"
                            >
                              Pending
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(c._id, "active")
                              }
                              className="bg-blue-500 text-white rounded-lg hover:bg-blue-600 py-1 px-2  "
                            >
                              Active
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(c._id, "completed")
                              }
                              className="bg-green-600 text-white  rounded-lg hover:bg-green-700 py-1 px-2"
                            >
                              Completed
                            </button>
                          </div>
                        )}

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
  )
}

export default WorkerStatus
