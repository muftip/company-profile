import React from "react";

export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-12 py-24">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-12">
        {/* About Us */}
        <h1 className="text-4xl sm:text-5xl font-bold text-blue-600 mb-10 text-left">
          About Us
        </h1>
        <p className="text-gray-700 mb-12 text-lg leading-relaxed text-left">
          We are a company dedicated to providing the best services for our clients. 
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>

        {/* Visi */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-left">
          Visi
        </h2>
        <p className="text-gray-700 mb-12 text-lg leading-relaxed text-left">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>

        {/* Misi */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-left">
          Misi
        </h2>
        <div className="text-gray-700 space-y-4 text-lg leading-relaxed text-left">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
        </div>
      </div>
    </div>
  );
}
