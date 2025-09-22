import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-4">
      {/* Card Utama */}
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Konten Atas */}
        <div className="p-6 sm:p-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-4">
            Welcome
          </h1>

          <p className="text-gray-700 leading-relaxed mb-6 text-sm sm:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi 
            ut aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Gambar di Bawah */}
        <img
          src="https://markdmartin.com/wp-content/uploads/2025/05/64465bbdd1fb9b690670b270-1536x1024.jpeg"
          alt="Company Building"
          className="w-full h-48 sm:h-64 md:h-80 object-cover"
        />

        {/* Sumber Gambar */}
        <p className="text-xs sm:text-sm text-gray-500 text-center mt-2 mb-4">
          Image from{" "}
          <a
            href="https://markdmartin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-600"
          >
            Mark D. Martin
          </a>
        </p>

        {/* Keterangan Izin */}
        <div className="p-4 sm:p-6 bg-gray-50 text-center text-gray-600">
          <p className="text-sm mb-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="text-xs">&copy; 2025 Company / All rights reserved</p>
        </div>
      </div>
    </div>
  );
}
