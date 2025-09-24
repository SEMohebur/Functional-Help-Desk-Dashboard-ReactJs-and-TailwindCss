import { FaHome, FaInfoCircle, FaPhone } from "react-icons/fa";
import { MdContactPhone } from "react-icons/md";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <MdContactPhone className="text-blue-400 text-2xl" />
          <span className="font-bold text-xl">Help Desk</span>
        </div>

        {/* Links */}
        <ul className="hidden md:flex space-x-6 font-medium">
          <li className="hover:text-blue-400 cursor-pointer flex items-center space-x-1">
            <FaHome />
            <span>Home</span>
          </li>
          <li className="hover:text-blue-400 cursor-pointer flex items-center space-x-1">
            <FaInfoCircle />
            <span>About</span>
          </li>
          <li className="hover:text-blue-400 cursor-pointer flex items-center space-x-1">
            <FaPhone />
            <span>Contact</span>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-2xl">&#9776;</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
