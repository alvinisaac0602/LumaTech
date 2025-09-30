"use client";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const services = [
    { title: "Web Development", description: "Responsive and SEO-friendly websites." },
    { title: "Mobile App Development", description: "Custom apps for iOS and Android." },
    { title: "UI/UX Design", description: "Beautiful and intuitive user interfaces." },
    { title: "Digital Marketing", description: "Grow your online presence effectively." },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white py-24 px-6 text-center md:text-left md:flex md:items-center md:justify-between max-w-7xl mx-auto">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Luma Technologies
          </h1>
          <p className="text-lg md:text-xl mb-6">
            Building modern websites and mobile apps to help your business grow.
          </p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </Link>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0 relative h-64 md:h-96">
          <Image
            src="/hero-image.png" // Replace with your hero image in public folder
            alt="Luma Technologies"
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-16 px-6 text-center max-w-7xl mx-auto rounded-lg shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">About Luma Technologies</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Luma Technologies is dedicated to providing innovative web and mobile solutions for businesses of all sizes. Our team of experts ensures high-quality, scalable, and user-friendly products to help your business succeed in the digital era.
        </p>
      </section>

      {/* CTA Section */}
      <section className="text-center py-16 bg-blue-600 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Start Your Project?
        </h2>
        <p className="mb-6 text-lg md:text-xl max-w-xl mx-auto">
          Contact Luma Technologies today and let’s bring your vision to life.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
