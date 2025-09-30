import React from "react";
import Image from "next/image";

const Services = () => {
  const websiteTypes = [
    {
      title: "Corporate Websites",
      description: "Professional websites for businesses and corporations.",
      image: "/web-corporate.jpg",
    },
    {
      title: "E-commerce Websites",
      description: "Online stores with secure payment gateways and inventory management.",
      image: "/web-ecommerce.jpg",
    },
    {
      title: "Portfolio Websites",
      description: "Showcase your skills, projects, or creative work online.",
      image: "/web-portfolio.jpg",
    },
    {
      title: "Blog / Content Websites",
      description: "Engaging blogs and content platforms to connect with your audience.",
      image: "/web-blog.jpg",
    },
  ];

  const mobileApps = [
    {
      title: "Business Apps",
      description: "Custom apps to manage operations and improve productivity.",
      image: "/app-business.jpg",
    },
    {
      title: "E-commerce Apps",
      description: "Mobile shopping apps for iOS and Android devices.",
      image: "/app-ecommerce.jpg",
    },
    {
      title: "Social Networking Apps",
      description: "Apps to connect people and build online communities.",
      image: "/app-social.jpg",
    },
    {
      title: "Utility Apps",
      description: "Apps that simplify daily tasks for users.",
      image: "/app-utility.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Our Services
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl">
          Luma Technologies provides cutting-edge web and mobile app solutions to help your business grow.
        </p>
      </section>

      {/* Website Development Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Website Development
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {websiteTypes.map((site, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="relative w-full h-48">
                <Image src={site.image} alt={site.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">{site.title}</h3>
                <p className="text-gray-600">{site.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mobile App Development Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Mobile App Development
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mobileApps.map((app, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="relative w-full h-48">
                <Image src={app.image} alt={app.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">{app.title}</h3>
                <p className="text-gray-600">{app.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="text-center py-16 bg-blue-600 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="mb-6 text-lg md:text-xl max-w-xl mx-auto">
          Contact Luma Technologies today and let’s bring your vision to life.
        </p>
        <a
          href="/contact"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default Services;

