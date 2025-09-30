"use client"; // only if you're using Next.js App Router
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-6 py-4">
      {/* Left: Logo */}
      <div className="text-2xl font-bold text-blue-600">
        <Link href="/"><img src="/logo.png" alt="Logo" className="h-8 w-auto" />
</Link>
      </div>

      {/* Middle: Navigation Links */}
      <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <Link href="/" className="hover:text-blue-600 transition">
          Home
        </Link>
        <Link href="/services" className="hover:text-blue-600 transition">
          Services
        </Link>
        <Link href="/contact" className="hover:text-blue-600 transition">
          Contact Us
        </Link>
      </div>

      {/* Right: Login */}
      <div>
        <Link
          href="/login"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;


