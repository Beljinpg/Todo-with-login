import React from "react";
import { useForm } from "react-hook-form";


const Login = ({ checkLogin, checkForm }) => {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm();



  const onSubmit = (data) => {
    const storedData = JSON.parse(localStorage.getItem("userInfo"));

    // Case 1: No signup data
    if (!storedData) {
      setError("apiError", { message: "Please signup first" });
      return;
    }

    // Case 2: Invalid credentials
    if (
      storedData.email !== data.email ||
      storedData.password !== data.password
    ) {
      setError("apiError", { message: "Invalid email or password" });
      return;
    }

    // ✅ Case 3: Success
    checkLogin();
  
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-10 shadow-2xl rounded-xl w-96"
      >
        <h2 className="text-center font-bold text-2xl mb-6 text-blue-700">Login</h2>

        {/* Email */}
        <div className="mb-3">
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
            onChange={() => clearErrors("apiError")} // clear global error on typing
            className="bg-white border border-neutral-300 w-full py-2 px-3 rounded focus:outline-0 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            autoComplete="off"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-5">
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
            onChange={() => clearErrors("apiError")} // clear global error on typing
            className="bg-white border border-neutral-300 w-full py-2 px-3 rounded focus:outline-0 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* API error (invalid credentials, not signed up, etc.) */}
        {errors.apiError && (
          <p className="text-red-600 text-center mb-3">
            {errors.apiError.message}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-800 transition"
        >
          Login
        </button>
        <div className="text-center">
          <span>Don't have an account? </span>
          <button className="text-blue-600" onClick={()=>checkForm()}>Signup</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
