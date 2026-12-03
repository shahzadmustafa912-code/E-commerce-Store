import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Users, Package, DollarSign, LayoutDashboard } from 'lucide-react';

const summary = [
  { label: 'Products', value: 120, icon: <Package className="text-orange-500" /> },
  { label: 'Orders', value: 340, icon: <ShoppingCart className="text-orange-500" /> },
  { label: 'Users', value: 80, icon: <Users className="text-orange-500" /> },
  { label: 'Revenue', value: '$12,000', icon: <DollarSign className="text-orange-500" /> },
];

const AdminDashboard = () => {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center gap-2">
          <LayoutDashboard className="text-orange-500" />
          <span className="font-bold text-xl text-gray-800">Admin</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/" className="block px-4 py-2 rounded hover:bg-orange-100">Dashboard</Link>
          <Link to="/products" className="block px-4 py-2 rounded hover:bg-orange-100">Products</Link>
          <Link to="/orders" className="block px-4 py-2 rounded hover:bg-orange-100">Orders</Link>
          <Link to="/users" className="block px-4 py-2 rounded hover:bg-orange-100">Users</Link>
          <Link to="/categories" className="block px-4 py-2 rounded hover:bg-orange-100">Categories</Link>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Dashboard Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {summary.map((item) => (
            <div key={item.label} className="bg-white rounded-lg shadow p-6 flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-full">
                {item.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{item.value}</div>
                <div className="text-gray-600">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard; 