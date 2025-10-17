import React from "react";
import { useForm } from "react-hook-form";

import { toast } from "react-toastify";

const SignUp = ({checkForm}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

 

  const onSubmit = (data) => {
    console.log("Submitted Data:", data);

    // Check if a user already exists
    const existingUser = JSON.parse(localStorage.getItem("userInfo"));
    if (existingUser && existingUser.email === data.email) {
      toast("User already exists. Please login.");
      return;
    }

    // Save new user
    localStorage.setItem("userInfo", JSON.stringify(data));
    console.log("User saved to localStorage:", data);

    toast("Signup successful! Please login.");
    checkForm()
    reset();
    
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-50">
      <form
        className="bg-white p-10 shadow-2xl rounded-xl w-96"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-center font-bold text-2xl mb-6 text-blue-700">
          Sign Up
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            {...register("name", { required: "Name is required" })}
            className="w-full px-3 py-2 bg-white border border-neutral-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoComplete="off"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className="w-full px-3 py-2 bg-white border border-neutral-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoComplete="off"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block font-medium mb-1">Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 4,
                message: "Password must be at least 4 characters",
              },
              maxLength: {
                value: 6,
                message: "Password must not exceed 6 characters",
              },
            })}
            className="w-full px-3 py-2 bg-white border border-neutral-400 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoComplete="off"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-800 transition"
        >
          Sign Up
        </button>
        <div className="text-center">
          <span>Already have an account? </span>
          <button className="text-blue-600" onClick={()=>checkForm()}>Login</button>
        </div>
      </form>
      
    </div>
  );
};

export default SignUp;
