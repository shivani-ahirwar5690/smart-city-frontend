import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

   const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        data
      );

      console.log("Response", res.data);
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("role", res.data.user.role);
      const role = res.data.user.role;

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "worker") {
        navigate("/worker");
      } else {
        navigate("/user");
      }

      alert("Login successful");
      reset();

    } catch (err) {
      console.log(err.response?.data?.message);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-lg w-[350px]">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">Login</h2>

       
        <input
          type="email"
          placeholder="Enter Email"
          {...register("email", { required: "Email is required" })}
          className="w-full border p-2 rounded mb-1 focus:outline-blue-700"/>
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">
            {errors.email.message}
          </p>
        )}
  
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: "Password is required" })}
          className="w-full border p-2 rounded mb-1  focus:outline-blue-700"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-2">
            {errors.password.message}
          </p>
        )}

       
        <div className="text-right mb-2">
          <span
            onClick={() => navigate("/forgot-password")}
            className="text-sm text-blue-600 cursor-pointer"
          >
            Forgot password?
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded mt-2"
        >
          Login
        </button>

        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/auth/register")}
            className="text-blue-700 font-semibold cursor-pointer"
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;

