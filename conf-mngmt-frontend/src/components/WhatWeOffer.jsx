import React from "react";

function WhatWeOffer() {
  const services = [
    {
      title: "Conference Management",
      description: "Organize, schedule, and manage conferences efficiently.",
      icon: "📅"
    },
    {
      title: "Registration",
      description: "Allow users to register and manage their participation.",
      icon: "📝"
    },
    {
      title: "Publishing",
      description: "Publish schedules, research papers, and proceedings.",
      icon: "📚"
    },
    {
      title: "Smart Slides",
      description: "Enhance presentations with smart slide features.",
      icon: "📽️"
    }
  ];

  return (
    <section className="py-10 bg-[#02153d] text-center">
      <h2 className="text-3xl text-white font-bold mb-8">What We Offer</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-4">
        {services.map((service, index) => (
          <div key={index} className="bg-gradient-to-b from-[#00EED0]/60 to-[#02153d]/60 p-6 rounded hover:shadow-lg transition">
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-white">{service.title}</h3>
            <p className="text-white text-sm">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhatWeOffer;
