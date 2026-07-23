import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
    adminCode: "",
    workerCode: ""
  });

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        formData
      );
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("role", res.data.user.role);
      
      const userRole = res.data.user.role;

      if (userRole === "admin") {
        navigate("/admin");
      } else if (userRole === "worker") {
        navigate("/worker");
      } else {
        navigate("/user");
      }
      } catch (err) {
      console.log(err?.response?.data?.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">
        Register
      </h2>
        <div className="flex gap-4 mb-4 justify-center">
        {["user", "worker", "admin"].map((r) => (
          <label key={r}>
            <input
              type="radio"
              value={r}
             className="accent-blue-700"
              checked={role === r}
              onChange={(e) => {
                setRole(e.target.value);
                setFormData({ ...formData, role: e.target.value });
              }}
            />{" "}
            {r}
          </label>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-8 rounded-xl shadow-lg w-[450px]">
       <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          className="w-full border p-2 rounded mb-1  focus:outline-blue-700 " />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })}
          className="w-full border p-2 rounded mb-1 focus:outline-blue-700 "/>

        <input
         type="password"
          name="password"
          placeholder="Password"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="w-full border p-2 rounded mb-1 focus:outline-blue-700 "/>

       
        {role === "worker" && (
          <div className="bg-gray-50 p-4 rounded space-y-3">
            <h3 className="font-semibold">Worker Details</h3>
            <select className="w-full border p-2 rounded"
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}>
             <option value="">Select Department</option>
             <option value="garbage">Garbage</option>
             <option value="electricity">Electricity</option>
             <option value="water">Water-Leakage</option>
             <option value="road">Broken-Road</option>
             <option value="drainage">Drainage</option>
            </select>

            <input
              type="number"
              placeholder="Experience"
              className="w-full border p-2 rounded mb-1 focus:outline-blue-700 "
               onChange={(e) =>
               setFormData({ ...formData, experience: e.target.value })
               }/>
             <h3 className="font-semibold">Worker Access</h3>

              <input
             type="text"
            placeholder="Worker Code"
            onChange={(e) =>
            setFormData({ ...formData, workerCode: e.target.value })
           }
           className="w-full border p-2 rounded mb-1 focus:outline-blue-700 " />
          </div>
          )}

        {role === "admin" && (
       <div className="bg-gray-50 p-4 rounded space-y-3">
       <h3 className="font-semibold">Admin Access</h3>

    <input
      type="text"
      placeholder="Admin Code"
      onChange={(e) =>
        setFormData({ ...formData, adminCode: e.target.value })
      }
      className="w-full border p-2 rounded mb-1 focus:outline-blue-700 " />
     </div>
          )}
        <button className="w-full bg-blue-700 text-white p-2 rounded">
          Submit
        </button>
         <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <span
            onClick={(e) => {
              e.preventDefault();
              navigate("/auth/login"); 
            }}
            className="text-blue-700 font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;