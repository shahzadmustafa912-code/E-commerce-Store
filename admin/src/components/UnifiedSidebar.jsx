import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Folder,
  Star,
  LogOut,
  ChevronDown,
  ChevronRight,
  Settings,
  BarChart3,
  Bell,
  HelpCircle,
  Zap
} from 'lucide-react';

const UnifiedSidebar = () => {
  const { logout, user } = useAuth();
  const [expandedSections, setExpandedSections] = useState({
    management: true,
    analytics: false,
    settings: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const menuSections = [
    {
      id: 'management',
      title: 'Management',
      icon: <Package className="w-5 h-5" />,
      items: [
        { to: '/', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { to: '/products', label: 'Products', icon: <Package className="w-4 h-4" /> },
        { to: '/orders', label: 'Orders', icon: <ShoppingCart className="w-4 h-4" /> },
        { to: '/users', label: 'Users', icon: <Users className="w-4 h-4" /> },
        { to: '/categories', label: 'Categories', icon: <Folder className="w-4 h-4" /> },
      ]
    },
    {
      id: 'analytics',
      title: 'Analytics',
      icon: <BarChart3 className="w-5 h-5" />,
      items: [
        { to: '/reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
        { to: '/reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
        { to: '/insights', label: 'Insights', icon: <Zap className="w-4 h-4" /> },
      ]
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: <Settings className="w-5 h-5" />,
      items: [
        { to: '/notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
        { to: '/preferences', label: 'Preferences', icon: <Settings className="w-4 h-4" /> },
        { to: '/help', label: 'Help Center', icon: <HelpCircle className="w-4 h-4" /> },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white min-h-screen flex flex-col shadow-xl">
      {/* Header */}
      <div className="p-5 border-b border-blue-700">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="font-bold text-white text-lg">Z</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Z-Store Admin</h1>
            <p className="text-blue-200 text-xs">Premium Dashboard</p>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="bg-blue-800/50 rounded-lg p-3 mt-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-blue-200">Online</span>
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          </div>
          <div className="text-xs text-blue-200 mt-1">Last login: Today</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuSections.map((section) => (
          <div key={section.id} className="mb-2">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors hover:bg-blue-700/50"
            >
              <div className="flex items-center space-x-2">
                <div className="text-blue-300">
                  {section.icon}
                </div>
                <span className="font-medium text-sm">{section.title}</span>
              </div>
              {expandedSections[section.id] ? (
                <ChevronDown className="w-4 h-4 text-blue-300" />
              ) : (
                <ChevronRight className="w-4 h-4 text-blue-300" />
              )}
            </button>
            
            {expandedSections[section.id] && (
              <div className="ml-6 mt-1 space-y-1">
                {section.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm ${
                        isActive 
                          ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                          : 'text-blue-100 hover:bg-blue-700/30 hover:text-white'
                      }`
                    }
                  >
                    <div className="text-blue-300">
                      {item.icon}
                    </div>
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-blue-700">
        <div className="flex items-center space-x-3 mb-4 p-3 bg-blue-800/30 rounded-lg">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center">
            <span className="font-bold text-white text-sm">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name || 'Admin User'}</p>
            <p className="text-xs text-blue-200 truncate">{user?.email || 'admin@z-store.com'}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-700 hover:bg-blue-600 text-white rounded-lg transition-all transform hover:scale-105 shadow-md"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

      {/* Version Info */}
      <div className="px-4 py-3 border-t border-blue-700">
        <div className="text-center text-xs text-blue-300">
          Z-Store Admin v2.1
        </div>
      </div>
    </aside>
  );
};

export default UnifiedSidebar;