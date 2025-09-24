import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { TiSocialTwitter } from "react-icons/ti";
import { SlSocialInstagram } from "react-icons/sl";
import { SlSocialGithub } from "react-icons/sl";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Left - Logo/Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">Help Desk</h2>
            <p className="text-sm mt-2 text-gray-400">
              © {new Date().getFullYear()} Help Desk. All rights reserved.
            </p>
          </div>

          {/* Middle - Links */}
          <div className="flex justify-center space-x-6">
            <a href="#" className="hover:text-white transition">
              Home
            </a>
            <a href="#" className="hover:text-white transition">
              About
            </a>
            <a href="#" className="hover:text-white transition">
              Services
            </a>
            <a href="#" className="hover:text-white transition">
              Contact
            </a>
          </div>

          {/* Right - Social Icons */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="#" className="hover:text-blue-500 transition">
              <FaFacebookSquare />
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <TiSocialTwitter />
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <SlSocialInstagram />
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              <SlSocialGithub />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
