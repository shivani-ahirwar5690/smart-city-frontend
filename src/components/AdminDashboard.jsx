// import React, { useState } from 'react'

// const AdminDashboard = () => {
//     const[complaints, setComplaints] = useState([])

//   const total = complaints.length;
//   const pending = complaints.filter(c => c.status === "pending").length;
//   const active = complaints.filter(c => c.status === "active").length;
//   const completed = complaints.filter(c => c.status === "completed").length;


//   return (
//   <div>
  
//             <div className='text-2xl text-blue-800'>
//                <h1>Dashboard</h1>
//                <p>Welcome back! </p>               
//                </div>
//                <div className="grid grid-cols-4  mt-4 ">
//         <div className="w-60 h-25 bg-amber-100 p-4 rounded shadow text-center">
//            <h2>Total</h2>
//           <p className="text-2xl">{total}</p>
//          </div>
//          <div className="w-60 h-25 bg-amber-100 p-4 rounded shadow text-center">
//            <h2>Pending</h2>
//             <p className="text-2xl">{pending}</p>
//        </div>
//          <div className="w-60 h-25 bg-amber-50 p-4 rounded shadow text-center">
//             <h2>In Progress</h2>
//          <p className="text-2xl">{active}</p>
//          </div>
//             <div className="w-60 h-25 bg-amber-200 p-4 rounded shadow text-center">
//            <h2>Resolved</h2>
//            <p className="text-2xl">{completed}</p>
//          </div>
//        </div>
            

//   </div>
//   )
// }

// export default AdminDashboard

import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {

  const [complaints, setComplaints] = useState([]);

  const token = sessionStorage.getItem("token");

  // Fetch Complaints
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

    <div>

      {/* Heading */}
      <div className="text-2xl text-blue-800 mb-6">

        <h1 className="font-bold">
          Dashboard
        </h1>

        <p className="text-gray-600 text-lg">
          Welcome back!
        </p>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        {/* Total */}
        <div className="bg-white p-5 rounded-2xl shadow">

          <h2 className="text-gray-500">
            Total Complaints
          </h2>

          <p className="text-3xl font-bold mt-2">
            {total}
          </p>

        </div>

        {/* Pending */}
        <div className="bg-yellow-100 p-5 rounded-2xl shadow">

          <h2 className="text-yellow-700">
            Pending
          </h2>

          <p className="text-3xl font-bold mt-2">
            {pending}
          </p>

        </div>

        {/* Active */}
        <div className="bg-blue-100 p-5 rounded-2xl shadow">

          <h2 className="text-blue-700">
            Active
          </h2>

          <p className="text-3xl font-bold mt-2">
            {active}
          </p>

        </div>

        {/* Completed */}
        <div className="bg-green-100 p-5 rounded-2xl shadow">

          <h2 className="text-green-700">
            Completed
          </h2>

          <p className="text-3xl font-bold mt-2">
            {completed}
          </p>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;