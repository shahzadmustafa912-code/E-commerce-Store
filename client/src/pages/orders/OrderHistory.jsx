import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../config/api';
import ReviewModal from '../../components/ReviewModal';
import UnreviewedBanner from '../../components/UnreviewedBanner';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [confirmingOrderId, setConfirmingOrderId] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewOrder, setReviewOrder] = useState(null);
  const [reviewedOrders, setReviewedOrders] = useState([]);

  const handleConfirmDelivery = async (orderId) => {
    setConfirmingOrderId(orderId);
    setSuccessMsg('');
    try {
      await api.patch(`/orders/${orderId}/confirm-delivery`);
      setSuccessMsg('Delivery confirmed! Please leave a review.');
      setShowReviewModal(true);
      setReviewOrder(orderId);
      // Refresh orders
      const res = await api.get('/orders/myorders');
      setOrders(res.data);
    } catch (err) {
      setError('Failed to confirm delivery.');
    } finally {
      setConfirmingOrderId(null);
    }
  };






  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/myorders');
        setOrders(res.data);
      } catch (err) {
        setError('Failed to fetch orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Fetch reviewed orders for this user
  useEffect(() => {
    const fetchReviewed = async () => {
      try {
        const all = [];
        for (const order of orders) {
          if (order.status === 'delivered' && order.deliveredConfirmed) {
            const res = await api.get(`/reviews/order/${order._id}`);
            if (res.data && res.data.length > 0) all.push(order._id);
          }
        }
        setReviewedOrders(all);
      } catch {
        setReviewedOrders([]);
      }
    };
    if (orders.length > 0) fetchReviewed();
  }, [orders]);

  const filteredOrders = statusFilter === 'all'
    ? orders.filter(order => order && order._id) // Filter out any null/undefined orders
    : orders.filter(order => order && order._id && order.status === statusFilter);

  // Find the products for the order to review
  const reviewProducts = reviewOrder && Array.isArray(orders)
    ? (() => {
        const order = orders.find(o => o && o._id === reviewOrder);
        if (!order || !Array.isArray(order.items)) return [];
        
        return order.items
          .filter(item => item && (item.product || item._id)) // Ensure item has product or _id
          .map(item => {
            const product = item.product || {};
            const isProductObject = product && typeof product === 'object' && product !== null;
            
            return {
              _id: isProductObject ? (product._id || item._id || '') : (item.product || ''),
              name: isProductObject 
                ? (product.name || item.name || 'Product') 
                : (item.name || 'Product'),
              thumbnail: isProductObject && product.images && product.images[0]?.url 
                ? product.images[0].url 
                : '/placeholder.png'
            };
          });
      })()
    : [];

  return (
    <>
      <ReviewModal
        open={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        products={reviewProducts}
        orderId={reviewOrder}
        onReviewSubmitted={() => {
          setShowReviewModal(false);
          setReviewOrder(null);
        }}
      />
      <div className="min-h-[calc(100vh-80px)] flex flex-col items-center bg-gradient-main pt-24 pb-8">
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-xl p-8">
        <h1 className="text-3xl font-extrabold text-gradient text-center mb-6">My Orders</h1>
        <div className="mb-6 flex flex-wrap gap-2 items-center justify-center">
          <button onClick={() => setStatusFilter('all')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='all' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-700'}`}>All</button>
          <button onClick={() => setStatusFilter('pending')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='pending' ? 'bg-yellow-400 text-white' : 'bg-gray-100 text-gray-700'}`}>Pending</button>
          <button onClick={() => setStatusFilter('processing')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='processing' ? 'bg-blue-400 text-white' : 'bg-gray-100 text-gray-700'}`}>Processing</button>
          <button onClick={() => setStatusFilter('shipped')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='shipped' ? 'bg-purple-400 text-white' : 'bg-gray-100 text-gray-700'}`}>Shipped</button>
          <button onClick={() => setStatusFilter('delivered')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='delivered' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Delivered</button>
          <button onClick={() => setStatusFilter('cancelled')} className={`px-4 py-1 rounded-full font-semibold border ${statusFilter==='cancelled' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'}`}>Cancelled</button>
        </div>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-600 py-8">{error}</div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-8">No orders found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Order #</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Products</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.map(order => (
                  <React.Fragment key={order._id}>
                    {/* Delivery confirmation banner */}
                    {(order.status === 'delivered' && !order.deliveredConfirmed) && (
                      <tr>
                        <td colSpan={6} className="bg-green-50 text-green-900 px-4 py-2 text-center border-b">
                          <span>Your order has been delivered. Please confirm delivery.</span>
                          <button
                            className="ml-4 px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                            onClick={() => handleConfirmDelivery(order._id)}
                            disabled={confirmingOrderId === order._id}
                          >
                            {confirmingOrderId === order._id ? 'Confirming...' : 'Confirm Delivery'}
                          </button>
                        </td>
                      </tr>
                    )}
                    {/* Review notification/banner for delivered & confirmed but not reviewed */}
                    {(order.status === 'delivered' && order.deliveredConfirmed && !reviewedOrders.includes(order._id)) && (
                      <tr>
                        <td colSpan={6} className="border-b">
                          <UnreviewedBanner onReview={oid => {
                            setShowReviewModal(true);
                            setReviewOrder(oid);
                          }} orderId={order._id} />
                        </td>
                      </tr>
                    )}
                    <tr>
                      <td className="px-4 py-2 font-mono">{order._id.slice(-6)}</td>
                      <td className="px-4 py-2">{new Date(order.createdAt).toLocaleString()}</td>
                      <td className="px-4 py-2">
                        <span className={`capitalize px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>{order.status}</span>
                      </td>
                      <td className="px-4 py-2 font-bold text-orange-600">
                        {typeof order.total === 'number' ? order.total.toFixed(2) : (order.total ? Number(order.total).toFixed(2) : '0.00')}
                      </td>
                      <td className="px-4 py-2">
                        <div className="flex flex-col gap-2">
                          {order.items && order.items.map(item => {
                            const product = item.product || {};
                            const productId = product._id || item.product;
                            const name = product.name || item.name || 'Product';
                            const image = (product.images && product.images[0]?.url) || '/placeholder.png';
                            const price = typeof item.price === 'number' ? item.price.toFixed(2) : (item.price || '');
                            return (
                              <Link
                                key={productId}
                                to={`/products/${productId}`}
                                className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 rounded-lg px-2 py-1 transition border border-blue-100 hover:border-blue-300"
                                title={name}
                              >
                                <img
                                  src={image}
                                  alt={name}
                                  className="w-8 h-8 rounded object-cover border border-gray-200"
                                  onError={e => { e.target.onerror = null; e.target.src = '/placeholder.png'; }}
                                />
                                <span className="text-xs font-semibold text-blue-900 truncate max-w-[80px]">{name}</span>
                                {price && <span className="text-xs text-blue-700 font-mono">${price}</span>}
                              </Link>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-4 py-2">
                        <Link to={`/orders/${order._id}`} className="inline-block px-4 py-1 bg-orange-500 text-black rounded-full font-semibold hover:bg-orange-600 transition">Details</Link>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <style jsx>{`
        .text-gradient {
          background: linear-gradient(135deg, #f97316, #fb923c, #f97316);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .bg-gradient-main {
          background: linear-gradient(135deg, #f97316, #ea580c);
        }
      `}</style>
      </div>
    </>
  );
};

export default OrderHistory;
