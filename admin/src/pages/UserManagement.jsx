import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  User, 
  Mail, 
  Calendar, 
  Trash2, 
  Edit2,
  Users,
  Eye,
  Activity,
  Shield,
  TrendingUp,
  X,
  Filter,
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import api from '../config/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'user'
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let result = [...users];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term) ||
        user.role.toLowerCase().includes(term)
      );
    }

    // Apply role filter
    if (roleFilter !== 'all') {
      result = result.filter(user => user.role === roleFilter);
    }
    
    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    
    setFilteredUsers(result);
    setCurrentPage(1); // Reset to first page when filters change
  }, [users, searchTerm, roleFilter, sortConfig]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users');
      setUsers(response.data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch users. Please try again later.');
      console.error('Error fetching users:', err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      setIsLoading(true);
      const response = await api.put(`/users/${userId}`, { role: newRole });
      
      // Update users array
      const updatedUsers = users.map(user => 
        user._id === userId ? { ...user, role: newRole } : user
      );
      setUsers(updatedUsers);
      
      // Force update filtered users immediately
      setFilteredUsers(prevFiltered => 
        prevFiltered.map(user => 
          user._id === userId ? { ...user, role: newRole } : user
        )
      );
      
      // Clear any previous errors
      setError('');
    } catch (err) {
      setError('Failed to update user role');
      console.error('Error updating user role:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'user':
        return 'bg-blue-50 text-blue-700 border border-blue-100';
      default:
        return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getInitials = (name) => {
    const parts = (typeof name === 'string' ? name.trim() : '').split(/\s+/).filter(Boolean);
    return parts.map(part => part[0]).join('').toUpperCase() || 'U';
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const resetFilters = () => {
    setSearchTerm('');
    setRoleFilter('all');
    setCurrentPage(1);
  };

  const handleDeleteUser = async (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}? This action cannot be undone.`)) {
      try {
        setIsLoading(true);
        await api.delete(`/users/${user._id}`);
        setUsers(users.filter(u => u._id !== user._id));
      } catch (err) {
        setError('Failed to delete user');
        console.error('Error deleting user:', err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      role: user.role
    });
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveUser = async () => {
    try {
      setIsLoading(true);
      const response = await api.put(`/users/${selectedUser._id}`, formData);
      
      // Update the users array with new data
      const updatedUsers = users.map(user => 
        user._id === selectedUser._id ? { ...user, ...formData } : user
      );
      setUsers(updatedUsers);
      
      // Update the selected user to reflect changes immediately
      setSelectedUser({ ...selectedUser, ...formData });
      setIsEditing(false);
      
      // Clear any previous errors
      setError('');
      
      // Force re-render of filtered users
      setFilteredUsers(prevFiltered => 
        prevFiltered.map(user => 
          user._id === selectedUser._id ? { ...user, ...formData } : user
        )
      );
    } catch (err) {
      setError('Failed to update user');
      console.error('Error updating user:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate stats using useMemo for performance
  const stats = useMemo(() => ({
    totalUsers: users.length,
    adminCount: users.filter(u => u.role === 'admin').length,
    userCount: users.filter(u => u.role === 'user').length,
    recentUsersCount: users.filter(u => {
      if (!u.createdAt) return false;
      const userDate = new Date(u.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return userDate > weekAgo;
    }).length
  }), [users]);

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const pageButtons = [];
    const maxButtons = 5;
    
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    
    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageButtons.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium transition-colors duration-150 ${
            currentPage === i
              ? 'z-10 bg-blue-600 border-blue-600 text-white'
              : 'bg-white border-gray-300 text-gray-500 hover:bg-blue-50'
          }`}
        >
          {i}
        </button>
      );
    }
    return pageButtons;
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header with Stats */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-blue-900">
                User Management
              </h1>
              <p className="text-blue-700 mt-1">Manage and monitor your user base</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <div className="flex items-center space-x-1 text-sm text-blue-600">
                <Activity className="h-4 w-4" />
                <span>Live Dashboard</span>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Users Card */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Total Users</p>
                  <p className="text-3xl font-bold text-blue-900">{stats.totalUsers}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Admin Users Card */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Administrators</p>
                  <p className="text-3xl font-bold text-blue-800">{stats.adminCount}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Regular Users Card */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">Regular Users</p>
                  <p className="text-3xl font-bold text-blue-700">{stats.userCount}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            {/* New This Week Card */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">New This Week</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.recentUsersCount}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Search and Filter Section */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-blue-100">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-10 text-blue-400" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-12 pr-4 py-3 border border-blue-200 rounded-lg leading-5 bg-blue-50 placeholder-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                  placeholder="Search by name, email, or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="flex items-center space-x-3">
                {/* Role Filter */}
                <div className="relative">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center space-x-2 px-4 py-3 text-sm text-blue-600 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-all duration-200"
                  >
                    <Filter className="h-4 w-4" />
                    <span>Filter by Role</span>
                  </button>
                  
                  {showFilters && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-blue-200 z-50 overflow-hidden">
                      <div className="p-2">
                        <button
                          onClick={() => {
                            setRoleFilter('all');
                            setShowFilters(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded-md hover:bg-blue-50 transition-colors ${
                            roleFilter === 'all' ? 'bg-blue-100 text-blue-700' : 'text-blue-600'
                          }`}
                        >
                          All Roles
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('user');
                            setShowFilters(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded-md hover:bg-blue-50 transition-colors ${
                            roleFilter === 'user' ? 'bg-blue-100 text-blue-700' : 'text-blue-600'
                          }`}
                        >
                          Users Only
                        </button>
                        <button
                          onClick={() => {
                            setRoleFilter('admin');
                            setShowFilters(false);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm rounded-md hover:bg-blue-50 transition-colors ${
                            roleFilter === 'admin' ? 'bg-blue-100 text-blue-700' : 'text-blue-600'
                          }`}
                        >
                          Admins Only
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {(searchTerm || roleFilter !== 'all') && (
                  <button
                    onClick={resetFilters}
                    className="flex items-center space-x-2 px-4 py-3 text-sm text-blue-600 bg-blue-50 rounded-lg border border-blue-200 hover:bg-blue-100 transition-all duration-200"
                  >
                    <X className="h-4 w-4" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <X className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl shadow-sm p-8 border border-blue-100">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent absolute top-0"></div>
              </div>
              <p className="text-blue-600 mt-4 text-lg">Loading users...</p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm p-8 border border-blue-100">
              <div className="mx-auto h-20 w-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Users className="h-10 w-10 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-blue-900 mb-2">No users found</h3>
              <p className="text-blue-600 max-w-md mx-auto">
                {searchTerm || roleFilter !== 'all'
                  ? 'Try adjusting your search or filters to find what you\'re looking for.'
                  : 'There are no users in the system yet.'}
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-blue-100">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-blue-200">
                  <thead className="bg-blue-50">
                    <tr>
                      <th 
                        className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider cursor-pointer hover:bg-blue-100 transition-colors duration-150"
                        onClick={() => requestSort('name')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>User</span>
                          {sortConfig.key === 'name' && (
                            <span className="text-blue-500">
                              {sortConfig.direction === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider cursor-pointer hover:bg-blue-100 transition-colors duration-150"
                        onClick={() => requestSort('email')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Contact</span>
                          {sortConfig.key === 'email' && (
                            <span className="text-blue-500">
                              {sortConfig.direction === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </th>
                      <th 
                        className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider cursor-pointer hover:bg-blue-100 transition-colors duration-150"
                        onClick={() => requestSort('createdAt')}
                      >
                        <div className="flex items-center space-x-1">
                          <span>Joined</span>
                          {sortConfig.key === 'createdAt' && (
                            <span className="text-blue-500">
                              {sortConfig.direction === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </div>
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-blue-100">
                    {currentUsers.map((user) => (
                      <tr key={user._id} className="hover:bg-blue-50 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-12 w-12">
                              <div className="h-12 w-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
                                <span className="text-white text-sm font-semibold">
                                  {getInitials(user.name || user.email)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-semibold text-blue-900">
                                {user.name}
                              </div>
                              <div className="text-xs text-blue-500">
                                ID: {user._id.substring(0, 8)}...
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-blue-900 flex items-center">
                            <Mail className="h-4 w-4 mr-2 text-blue-400" />
                            {user.email}
                          </div>
                          {user.phone && (
                            <div className="text-xs text-blue-500 ml-6">
                              {user.phone}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-blue-900 flex items-center">
                            <Calendar className="h-4 w-4 mr-2 text-blue-400" />
                            {formatDate(user.createdAt)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleUpdate(user._id, e.target.value)}
                            disabled={isLoading}
                            className={`text-sm rounded-lg px-3 py-2 font-medium transition-all duration-200 cursor-pointer hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed ${getRoleColor(user.role)}`}
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => handleSelectUser(user)}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors duration-150"
                            >
                              <Eye className="h-4 w-4" />
                              <span>View</span>
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user)}
                              className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition-colors duration-150"
                              disabled={isLoading}
                            >
                              <Trash2 className="h-4 w-4" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              {filteredUsers.length > 0 && (
                <div className="bg-blue-50 px-6 py-4 flex items-center justify-between border-t border-blue-200">
                  <div className="flex-1 flex justify-between sm:hidden">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center px-4 py-2 border border-blue-300 text-sm font-medium rounded-lg text-blue-700 bg-white hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setCurrentPage(p => p + 1)}
                      disabled={indexOfLastUser >= filteredUsers.length}
                      className="ml-3 relative inline-flex items-center px-4 py-2 border border-blue-300 text-sm font-medium rounded-lg text-blue-700 bg-white hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-blue-600">
                        Showing <span className="font-medium">{indexOfFirstUser + 1}</span> to{' '}
                        <span className="font-medium">
                          {Math.min(indexOfLastUser, filteredUsers.length)}
                        </span>{' '}
                        of <span className="font-medium">{filteredUsers.length}</span> users
                      </p>
                    </div>
                    <div>
                      <nav className="relative z-0 inline-flex rounded-lg shadow-sm -space-x-px" aria-label="Pagination">
                        <button
                          onClick={() => setCurrentPage(1)}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-3 py-2 rounded-l-lg border border-blue-300 bg-white text-sm font-medium text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                        >
                          <ChevronsLeft className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-3 py-2 border border-blue-300 bg-white text-sm font-medium text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        
                        {/* Page numbers */}
                        {generatePageNumbers()}
                        
                        <button
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          disabled={currentPage >= totalPages}
                          className="relative inline-flex items-center px-3 py-2 border border-blue-300 bg-white text-sm font-medium text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setCurrentPage(totalPages)}
                          disabled={currentPage >= totalPages}
                          className="relative inline-flex items-center px-3 py-2 rounded-r-lg border border-blue-300 bg-white text-sm font-medium text-blue-500 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                        >
                          <ChevronsRight className="h-4 w-4" />
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Enhanced User Details Modal with Fixed Header */}
          {selectedUser && (
            <div className="fixed inset-0 bg-blue-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div 
                className="relative bg-white rounded-xl shadow-xl border border-blue-200 w-full max-w-2xl max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Fixed Header */}
                <div className="flex-shrink-0 bg-blue-600 rounded-t-xl px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-12 w-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-semibold text-lg">
                          {getInitials(selectedUser.name || selectedUser.email)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold text-white truncate">
                          {selectedUser.name || selectedUser.email || 'Unnamed user'}
                        </h3>
                        <p className="text-blue-100 text-sm truncate">User Profile Details</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedUser(null);
                        setIsEditing(false);
                        setShowFilters(false);
                      }}
                      className="h-8 w-8 bg-blue-500 hover:bg-blue-400 rounded-lg flex-shrink-0 flex items-center justify-center transition-colors duration-150"
                    >
                      <X className="h-5 w-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto">
                  <div className="p-6 space-y-6">
                    {/* Contact Information */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-semibold text-blue-900 flex items-center">
                          <Mail className="h-5 w-5 mr-2 text-blue-600" />
                          Contact Information
                        </h4>
                        {!isEditing && (
                          <button
                            onClick={() => setIsEditing(true)}
                            className="text-sm text-blue-600 hover:text-blue-800 flex items-center transition-colors duration-150"
                          >
                            <Edit2 className="h-4 w-4 mr-1" />
                            Edit
                          </button>
                        )}
                      </div>
                      
                      {isEditing ? (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-blue-700 mb-1">Full Name</label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
                            />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-blue-700 mb-1">Email Address</label>
                              <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-blue-700 mb-1">Phone Number</label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
                                placeholder="+1234567890"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium text-blue-600">Full Name</label>
                            <p className="text-blue-900 font-medium">{selectedUser.name}</p>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="text-sm font-medium text-blue-600">Email Address</label>
                              <p className="text-blue-900 font-medium break-all">{selectedUser.email}</p>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-blue-600">Phone Number</label>
                              <p className="text-blue-900 font-medium">{selectedUser.phone || 'Not provided'}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Account Information */}
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                      <h4 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
                        <Shield className="h-5 w-5 mr-2 text-blue-600" />
                        Account Information
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-blue-700 mb-1">Role</label>
                          {isEditing ? (
                            <select
                              name="role"
                              value={formData.role}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-150"
                            >
                              <option value="user">User</option>
                              <option value="admin">Administrator</option>
                            </select>
                          ) : (
                            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-sm font-medium ${getRoleColor(selectedUser.role)}`}>
                              {selectedUser.role === 'admin' ? (
                                <Shield className="h-4 w-4 mr-1" />
                              ) : (
                                <User className="h-4 w-4 mr-1" />
                              )}
                              {selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1)}
                            </span>
                          )}
                        </div>
                        <div>
                          <label className="text-sm font-medium text-blue-600">Member Since</label>
                          <p className="text-blue-900 font-medium flex items-center mt-1">
                            <Calendar className="h-4 w-4 mr-2 text-blue-400" />
                            {formatDate(selectedUser.createdAt)}
                          </p>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-sm font-medium text-blue-600">User ID</label>
                          <p className="text-blue-900 font-mono text-sm break-all">{selectedUser._id}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fixed Footer */}
                <div className="flex-shrink-0 bg-blue-50 rounded-b-xl px-6 py-4 border-t border-blue-200">
                  <div className="flex items-center justify-end space-x-3">
                    {isEditing ? (
                      <>
                        <button
                          onClick={() => setIsEditing(false)}
                          className="px-6 py-2 bg-blue-200 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-150"
                          disabled={isLoading}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveUser}
                          className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm flex items-center"
                          disabled={isLoading}
                        >
                          {isLoading ? (
                            <>
                                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Saving...
                            </>
                          ) : 'Save Changes'}
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setSelectedUser(null);
                            setShowFilters(false);
                          }}
                          className="px-6 py-2 bg-blue-200 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-150"
                        >
                          Close
                        </button>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 shadow-sm flex items-center"
                        >
                          <Edit2 className="h-4 w-4 mr-1" />
                          Edit User
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Click outside to close filter dropdown */}
        {showFilters && (
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setShowFilters(false)}
          />
        )}
      </div>
    </div>
  );
};

export default UserManagement;