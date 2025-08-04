import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaSignInAlt, FaUserPlus, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Left side - Logo/Home */}
        <Link to="/" className="flex items-center space-x-2 hover:text-blue-200">
          <FaHome className="text-xl" />
          <span className="font-bold">MyApp</span>
        </Link>

        {/* Right side - Navigation Links */}
        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <>
              <Link 
                to="/dashboard" 
                className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                <FaTachometerAlt />
                <span>Dashboard</span>
              </Link>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                <FaSignInAlt />
                <span>Login</span>
              </Link>
              <Link 
                to="/signup" 
                className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                <FaUserPlus />
                <span>Signup</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;