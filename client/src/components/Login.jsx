import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

   const navigate = useNavigate();

   if (localStorage.getItem("isLoggedIn") === "true") {
  navigate("/");
}


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // reset error on input change
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (!form.email || !form.password) {
    setError("Please fill in both email and password.");
    return;
  }

  // Get user from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    setError("No account found. Please sign up first.");
    return;
  }

  if (
    storedUser.email === form.email &&
    storedUser.password === form.password
  ) {
    alert("Logged in successfully!");

    // Save login state
    localStorage.setItem("isLoggedIn", "true");

    // ✅ Navigate to Hero / Home page
    navigate("/");
  } else {
    setError("Invalid email or password.");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login to Your Account</h2>

        {error && (
          <div className="mb-4 text-red-600 text-sm font-medium">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition"
          >
            Log In
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{" "}
        <span
    className="text-indigo-600 cursor-pointer"
    onClick={() => navigate("/signup")}
  >
    Sign up
  </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
