import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CustomersAlsoPurchased from "./CustomersAlsoPurchased";
import Features from "./Features";


const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const scrollToFeatures = () => {
  const element = document.getElementById("features");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  navigate("/login");
};


  return (
    <div className="bg-white">
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8">
          {/* Logo */}
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                className="h-8 w-auto"
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                alt=""
              />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden  lg:flex lg:gap-x-12">
            <button
              onClick={() => navigate("/product")}
              className="text-sm font-semibold hover:bg-indigo-400"
            >
              Product
            </button>
           <button
  onClick={scrollToFeatures}
  className="text-sm font-semibold text-gray-900"
>
  Features
</button>
               <button
    onClick={() => navigate("/marketplace")}
    className="text-sm font-semibold text-gray-900 hover:bg-indigo-400"
  >
    Marketplace
  </button>
            <a href="#" className="text-sm font-semibold text-gray-900">
              Company
            </a>
             <button
              onClick={() => navigate("/cart")}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              Cart
            </button>
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          {isLoggedIn ? (
  <button
    onClick={handleLogout}
    className="text-sm font-semibold text-red-600 hover:text-red-700"
  >
    Logout
  </button>
) : (
  <button
    onClick={() => navigate("/login")}
    className="text-sm font-semibold text-gray-900"
  >
    Log in →
  </button>
)}

          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-black/20"
              onClick={() => setMenuOpen(false)}
            />
            <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <img
                  className="h-8 w-auto"
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                  alt=""
                />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="-m-2.5 rounded-md p-2.5 text-gray-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="mt-6 space-y-2">
                {["Product", "Features", "Marketplace", "Company"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      if (item === "Product") {
                        navigate("/product");
                        setMenuOpen(false);
                      }
                      // Add more navigation if needed for other items
                    }}
                    className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-gray-50 w-full text-left"
                  >
                    {item}
                  </button>
                ))}
                <a
                  href="#"
                  className="block rounded-lg px-3 py-2 text-base font-semibold text-gray-900 hover:bg-gray-50"
                >
                  Log in
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
          <h1 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">
            Data to enrich your online business
          </h1>
          <p className="mt-8 text-lg text-gray-500 sm:text-xl">
            Anim aute id magna aliqua ad ad non deserunt sunt.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a className="rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
              Get started
            </a>
            <a className="text-sm font-semibold text-gray-900">Learn more →</a>
          </div>
        </div>
      </div>
        <CustomersAlsoPurchased />
          <Features />
    </div>

  




    
  );
};

export default Hero;
