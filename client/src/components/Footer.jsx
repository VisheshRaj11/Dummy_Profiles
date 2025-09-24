import React from "react";

const Footer = () => {
  return (
    <footer className=" text-gray-300 py-4 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <p className="text-sm">&copy; 2025 LinkedIn Clone. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-green-300 transition-colors">Privacy</a>
          <a href="#" className="hover:text-green-300 transition-colors">Terms</a>
          <a href="#" className="hover:text-green-300 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
