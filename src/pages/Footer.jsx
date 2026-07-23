import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        <div>
          <h2 className="text-2xl font-bold text-purple-500">SmartCity</h2>
          <p className="mt-3 text-sm">
            Making cities smarter and cleaner
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
         <ul className="space-y-2 text-sm">
            <li><a href="/home" className="hover:text-purple-400">Home</a></li>
            <li><a href="/home/features" className="hover:text-purple-400">Features</a></li>
            <li><a href="/home/complaints" className="hover:text-purple-400">complaints</a></li>
            <li><a href="/home/contact-us" className="hover:text-purple-400">Contact us</a></li>
        </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Contact
          </h3>
          <p className="text-sm">Email: support@smartcity.com</p>
          <p className="text-sm mt-1">Phone: +91 9876543210</p>
        </div>

      </div>

      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © 2026 SmartCity | All rights reserved
      </div>
    </footer>
  );
};

export default Footer;