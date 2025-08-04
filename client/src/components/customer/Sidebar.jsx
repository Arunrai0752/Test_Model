import React from 'react';
import { FaHome, FaChartBar, FaShoppingCart, FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 text-white shadow-lg">
   
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Admin Panel</h1>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          <li>
            <Link 
              to="/" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition"
            >
              <FaHome className="mr-3" />
              <span>Dashboard</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/analytics" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition"
            >
              <FaChartBar className="mr-3" />
              <span>Analytics</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/products" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition"
            >
              <FaShoppingCart className="mr-3" />
              <span>Products</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/users" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition"
            >
              <FaUser className="mr-3" />
              <span>Users</span>
            </Link>
          </li>
          <li>
            <Link 
              to="/settings" 
              className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition"
            >
              <FaCog className="mr-3" />
              <span>Settings</span>
            </Link>
          </li>
        </ul>
      </nav>

      {/* Bottom Section - Logout */}
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
        <button className="flex items-center w-full p-3 rounded-lg hover:bg-gray-700 transition">
          <FaSignOutAlt className="mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;