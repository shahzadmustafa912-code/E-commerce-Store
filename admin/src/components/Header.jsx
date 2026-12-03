import React from 'react';
import { useAuth } from '../context/AuthContext';

const Header = ({ title }) => {
  const { logout } = useAuth();
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-200">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      <div className="flex items-center gap-4">
        {/* Future: notifications/profile */}
        <button
          onClick={logout}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header; 