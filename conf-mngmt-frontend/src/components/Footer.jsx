import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#010a1c] text-white py-8 px-4 mt-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Branding */}
        <div>
          <h2 className="text-xl font-bold text-[#00EED0] mb-2">Confexia</h2>
          <p className="text-sm text-gray-300">
            Simplifying conference planning, registration, and publishing.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:text-[#00EED0]">Home</Link></li>
            <li><Link to="/register" className="hover:text-[#00EED0]">Register</Link></li>
            <li><Link to="/dashboard" className="hover:text-[#00EED0]">Dashboard</Link></li>
            <li><Link to="/login" className="hover:text-[#00EED0]">Login</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold mb-2">Contact Us</h3>
          <p className="text-sm text-gray-300">Email: support@confexia.com</p>
          <p className="text-sm text-gray-300">Phone: +91 98765 43210</p>
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Confexia. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
