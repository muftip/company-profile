import React from "react";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      img: "https://hrnesia.com/wp-content/uploads/2024/10/tugas-web-developer-dan-gaji-per-bulan.jpeg",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ut eros non orci feugiat dapibus.",
    },
    {
      title: "Mobile Applications",
      img: "https://iteratorstesting.com/images/_fullSize/mobile-app-performance-testing.jpg",
      desc: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
    {
      title: "UI/UX Design",
      img: "https://suitmedia.static-assets.id/storage/files/tinymce/RwbLRVfdwEWPSXIowg8UG6mmHADzpUBjfjzMPgti.png",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
  ];

  return (
    <div className="px-12 py-24 bg-gray-50 min-h-screen">
      <h1 className="text-5xl font-bold mb-20 text-center">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition duration-300 overflow-hidden"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-10">
              <h2 className="text-2xl font-semibold mb-6">{service.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
