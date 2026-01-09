import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();
if (localStorage.getItem("isLoggedIn") === "true") {
  navigate("/");
}

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSignup = (e) => {
  e.preventDefault();

  const { name, email, password, confirmPassword } = formData;

  if (!name || !email || !password || !confirmPassword) {
    alert("All fields are required");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // ✅ Save FULL user including password
  localStorage.setItem(
    "user",
    JSON.stringify({ name, email, password })
  );

  alert("Signup successful!");
  navigate("/login");
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="w-full border rounded-md px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            onChange={handleChange}
          />

       <button
  type="submit"
  className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700"
>
  Sign Up
</button>

        </form>

        <p className="text-center text-sm mt-4 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
