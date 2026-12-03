import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Printer, Download, X, Search, Filter, ChevronDown, Calendar, User, DollarSign, Package, Eye , RefreshCw } from 'lucide-react';

// Utility to format prices as $X.XX
const formatPrice = (amount) => {
  if (typeof amount !== 'number') amount = Number(amount) || 0;
  return `$${amount.toFixed(2)}`;
};

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const orderDetailsRef = useRef(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/orders', {
        params: {
          populate: 'items.product', // Ensure products are populated in the response
        },
      });
      console.log('Orders API Response:', response.data);
      setOrders(response.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to fetch orders. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      setIsLoading(true);
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
        status: newStatus,
      });
      await fetchOrders();
      // Update the selected order if it's the one being updated
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(prev => ({
          ...prev,
          status: newStatus
        }));
      }
    } catch (err) {
      setError('Failed to update order status');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-blue-200 text-blue-900';
      case 'shipped':
        return 'bg-blue-300 text-blue-900';
      case 'delivered':
        return 'bg-blue-500 text-white';
      case 'cancelled':
        return 'bg-blue-100 text-blue-800 opacity-70';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  // Filter orders by status and search query
  const filteredOrders = orders.filter(order => {
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    const matchesSearch = searchQuery === '' || 
      order.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.user?.email?.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const handlePrintOrder = () => {
    const printWindow = window.open('', '', 'width=800,height=600');
    const orderDetails = orderDetailsRef.current;
    
    if (orderDetails) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Order #${selectedOrder?._id?.slice(-6) || ''}</title>
            <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
            <style>
              @media print {
                @page { margin: 0; }
                body { margin: 1.6cm; }
                .no-print { display: none !important; }
              }
            </style>
          </head>
          <body>
            <div class="p-6">
              <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold">Order #${selectedOrder?._id?.slice(-6) || ''}</h1>
                <div class="text-sm text-gray-600">
                  ${formatDate(selectedOrder?.createdAt || '')}
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h2 class="text-lg font-semibold mb-2">Shipping Address</h2>
                  <div class="bg-gray-50 p-4 rounded">
                    ${selectedOrder?.shippingAddress?.street || ''}<br>
                    ${selectedOrder?.shippingAddress?.city || ''}, ${selectedOrder?.shippingAddress?.state || ''} ${selectedOrder?.shippingAddress?.zipCode || ''}<br>
                    ${selectedOrder?.shippingAddress?.country || ''}
                  </div>
                </div>
                <div>
                  <h2 class="text-lg font-semibold mb-2">Order Summary</h2>
                  <div class="bg-gray-50 p-4 rounded">
                    <div class="flex justify-between mb-2">
                      <span>Status:</span>
                      <span class="font-medium">${selectedOrder?.status?.charAt(0).toUpperCase() + selectedOrder?.status?.slice(1) || ''}</span>
                    </div>
                    <div class="flex justify-between mb-2">
                      <span>Payment Method:</span>
                      <span class="font-medium">${selectedOrder?.paymentMethod?.toUpperCase() || 'N/A'}</span>
                    </div>
                    <div class="border-t border-gray-200 my-2"></div>
                    <div class="flex justify-between font-semibold">
                      <span>Total:</span>
                      <span>$${selectedOrder?.total?.toFixed(2) || '0.00'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <h2 class="text-lg font-semibold mb-2">Order Items</h2>
              <div class="bg-white border rounded-lg overflow-hidden">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    ${selectedOrder?.items?.map(item => `
                      <tr>
                        <td class="px-6 py-4 whitespace-nowrap">
                          <div class="flex items-center">
                            ${item.product?.image ? `
                              <div class="flex-shrink-0 h-10 w-10 mr-3">
                                <img class="h-10 w-10 rounded" src="${item.product.image}" alt="${item.product.name || 'Product'}">
                              </div>
                            ` : ''}
                            <div>
                              <div class="text-sm font-medium text-gray-900">${item.product?.name || 'Unknown Product'}</div>
                              ${item.product?.sku ? `<div class="text-xs text-gray-500">SKU: ${item.product.sku}</div>` : ''}
                            </div>
                          </div>
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          $${item.price?.toFixed(2) || '0.00'}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ${item.quantity || 0}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          $${(item.price * item.quantity)?.toFixed(2) || '0.00'}
                        </td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              
              <div class="flex justify-end mt-6">
                <div class="text-right">
                  <div class="text-sm text-gray-600">Subtotal: $${selectedOrder?.subtotal?.toFixed(2) || '0.00'}</div>
                  ${selectedOrder?.shippingPrice > 0 ? `
                    <div class="text-sm text-gray-600">Shipping: $${selectedOrder.shippingPrice.toFixed(2)}</div>
                  ` : ''}
                  ${selectedOrder?.taxPrice > 0 ? `
                    <div class="text-sm text-gray-600">Tax: $${selectedOrder.taxPrice.toFixed(2)}</div>
                  ` : ''}
                  <div class="text-lg font-semibold mt-2">Total: $${selectedOrder?.total?.toFixed(2) || '0.00'}</div>
                </div>
              </div>
            </div>
            
            <script>
              window.onload = function() {
                window.print();
                setTimeout(function() {
                  window.close();
                }, 1000);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleDownloadOrder = () => {
    handlePrintOrder();
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-blue-800 mb-4 md:mb-0">Order Management</h1>
            <button 
              onClick={fetchOrders}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Orders
            </button>
          </div>

          {/* Filters and Search */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-blue-400" />
              </div>
              <input
                type="text"
                placeholder="Search orders..."
                className="pl-10 pr-4 py-2 w-full border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-blue-400" />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-10 py-2 w-full border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <ChevronDown className="h-5 w-5 text-blue-400" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-blue-400" />
              </div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="pl-10 pr-10 py-2 w-full border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <ChevronDown className="h-5 w-5 text-blue-400" />
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-blue-100">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Total
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-blue-100">
                    {filteredOrders.map((order) => (
                      <tr key={order._id} className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-blue-900">#{order._id.slice(-6)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="bg-blue-100 p-2 rounded-full mr-3">
                              <User className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-blue-900">{order.user?.name || 'N/A'}</div>
                              <div className="text-sm text-blue-600">{order.user?.email || 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-blue-900">
                            {formatDate(order.createdAt)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <DollarSign className="h-4 w-4 text-blue-600 mr-1" />
                            <div className="text-sm font-medium text-blue-900">
                              ${typeof order.total === 'number' ? order.total.toFixed(2) : (order.total ? Number(order.total).toFixed(2) : '0.00')}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={order.status}
                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                            className={`text-xs rounded-full px-3 py-1 font-semibold ${getStatusColor(order.status)} border-none focus:ring-2 focus:ring-blue-500`}
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-lg flex items-center transition-colors"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredOrders.length === 0 && (
                <div className="text-center py-12">
                  <Package className="mx-auto h-12 w-12 text-blue-300" />
                  <h3 className="mt-2 text-lg font-medium text-blue-900">No orders found</h3>
                  <p className="mt-1 text-sm text-blue-600">
                    {searchQuery || statusFilter !== 'all' || dateFilter !== 'all' 
                      ? 'Try changing your filters or search query' 
                      : 'No orders have been placed yet'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 bg-blue-900 bg-opacity-75 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
          <div 
            ref={orderDetailsRef}
            className="relative bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white z-10 border-b border-blue-100 rounded-t-xl p-6 flex justify-between items-center">
              <h3 className="text-xl font-bold text-blue-900">
                Order #{selectedOrder._id?.slice(-6)}
              </h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleDownloadOrder}
                  className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                  title="Download as PDF"
                  disabled={isLoading}
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={handlePrintOrder}
                  className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                  title="Print"
                  disabled={isLoading}
                >
                  <Printer className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                  title="Close"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Shipping Address</h4>
                  <p className="text-sm text-blue-600">
                    {selectedOrder.shippingAddress?.street || ''}<br />
                    {selectedOrder.shippingAddress?.city || ''}, {selectedOrder.shippingAddress?.state || ''} {selectedOrder.shippingAddress?.zipCode || ''}<br />
                    {selectedOrder.shippingAddress?.country || ''}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Order Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-600">Order Status:</span>
                      <select
                        value={selectedOrder.status}
                        onChange={(e) => handleStatusUpdate(selectedOrder._id, e.target.value)}
                        className={`text-xs rounded-full px-3 py-1 font-semibold ${getStatusColor(selectedOrder.status)} border-none focus:ring-2 focus:ring-blue-500`}
                        disabled={isLoading}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-600">Order Date:</span>
                      <span className="text-sm font-medium text-blue-900">{formatDate(selectedOrder.createdAt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-blue-600">Payment Method:</span>
                      <span className="text-sm font-medium text-blue-900">{selectedOrder.paymentMethod?.toUpperCase() || 'N/A'}</span>
                    </div>
                    <div className="border-t border-blue-200 my-2"></div>
                    <div className="flex justify-between font-semibold text-blue-900">
                      <span>Total Amount:</span>
                      <span>${typeof selectedOrder.total === 'number' ? selectedOrder.total.toFixed(2) : '0.00'}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <h4 className="font-semibold text-blue-800 mb-3">Order Items</h4>
              <div className="bg-white border border-blue-100 rounded-lg overflow-hidden mb-6">
                <table className="min-w-full divide-y divide-blue-100">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Product</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Quantity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-blue-100">
                    {Array.isArray(selectedOrder.items) && selectedOrder.items.map((item) => {
                      const getImageUrl = (item) => {
                        return item.image || 
                              item.product?.images?.[0]?.url || 
                              item.product?.images?.[0] ||
                              item.product?.image ||
                              null;
                      };
                      
                      const productName = item.name || 
                                        item.product?.name || 
                                        'Product';
                      
                      const sku = item.sku || 
                                 item.product?.sku || 
                                 (item.product?._id ? item.product._id.slice(-6) : 'N/A');
                      
                      return (
                      <tr key={item._id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 mr-3 bg-blue-100 rounded-lg flex items-center justify-center">
                              {getImageUrl(item) ? (
                                <img 
                                  className="h-10 w-10 rounded-lg object-cover" 
                                  src={getImageUrl(item)} 
                                  alt={productName}
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextElementSibling?.classList.remove('hidden');
                                  }}
                                />
                              ) : null}
                              <div className="text-blue-300 text-xs text-center px-1 hidden">
                                <Package className="w-6 h-6" />
                              </div>
                            </div>
                            <div>
                              <div className="text-sm font-medium text-blue-900">
                                {productName}
                              </div>
                              <div className="text-xs text-blue-500">
                                SKU: {sku}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                          ${item.price?.toFixed(2) || '0.00'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                          {item.quantity || 0}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-900">
                          ${(item.price * item.quantity)?.toFixed(2) || '0.00'}
                        </td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
              
              <div className="flex justify-end">
                <div className="text-right bg-blue-50 p-4 rounded-lg w-full md:w-1/3">
                  <div className="text-sm text-blue-600 mb-1">
                    Subtotal: ${selectedOrder.subtotal?.toFixed(2) || '0.00'}
                  </div>
                  {selectedOrder.shippingPrice > 0 && (
                    <div className="text-sm text-blue-600 mb-1">
                      Shipping: ${selectedOrder.shippingPrice?.toFixed(2) || '0.00'}
                    </div>
                  )}
                  {selectedOrder.taxPrice > 0 && (
                    <div className="text-sm text-blue-600 mb-1">
                      Tax: ${selectedOrder.taxPrice?.toFixed(2) || '0.00'}
                    </div>
                  )}
                  <div className="border-t border-blue-200 my-2 pt-2 text-lg font-semibold text-blue-900">
                    Total: ${selectedOrder.total?.toFixed(2) || '0.00'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;