import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left: Logo & Description */}
        <div>
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/logo.png" alt="Logo" width={40} height={40} />
            <span className="text-xl font-bold text-white">Luma TEchnologies</span>
          </Link>
          <p className="mt-4 text-gray-400">
            Building modern websites and mobile apps to help your business grow.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-blue-400">Home</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-blue-400">Services</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-blue-400">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Right: Social Media */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <Link href="https://facebook.com" target="_blank" className="hover:text-blue-500">
              <FaFacebook />
            </Link>
            <Link href="https://twitter.com" target="_blank" className="hover:text-blue-400">
              <FaTwitter />
            </Link>
            <Link href="https://instagram.com" target="_blank" className="hover:text-pink-500">
              <FaInstagram />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} MyCompany. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

