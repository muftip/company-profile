import React from "react";
import { FaWhatsapp, FaEnvelope, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-blue-600 mb-10 text-center">
          Contact Us
        </h1>

        {/* Peta */}
        <div>
          <iframe
            title="Company Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.615737138432!2d110.36948941532723!3d-7.792456779711692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a578d1cda5d15%3A0x42c83a1a5d5f7a1a!2sYogyakarta!5e0!3m2!1sen!2sid!4v1675678901234!5m2!1sen!2sid"
            width="100%"
            height="350"
            allowFullScreen=""
            loading="lazy"
            className="rounded-xl shadow-md"
          ></iframe>
        </div>

        {/* Icon Sosial */}
        <div className="mt-12 flex justify-center gap-20">
          <a
            href="mailto:info@mycompany.com"
            className="text-blue-500 hover:text-blue-700 transition"
          >
            <FaEnvelope size={50} />
          </a>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-500 hover:text-green-700 transition"
          >
            <FaWhatsapp size={50} />
          </a>

          <a
            href="https://www.linkedin.com/in/username/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900 transition"
          >
            <FaLinkedin size={50} />
          </a>
        </div>

        {/* Copyright */}
        <p className="mt-10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} MyCompany. All rights reserved.
        </p>
      </div>
    </div>
  );
}
