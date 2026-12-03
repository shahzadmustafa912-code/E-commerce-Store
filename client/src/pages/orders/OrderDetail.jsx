import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../config/api';

const OrderDetail = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${orderId}`);
        setOrder(res.data);
      } catch (err) {
        setError('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!order) return <div className="p-8 text-center">Order not found.</div>;

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gradient-main pt-24 pb-8">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-xl p-8 mt-8 mb-8">
        <h1 className="text-3xl font-extrabold text-gradient text-center mb-6">Order Details</h1>
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Order #</span>
            <span className="font-mono text-orange-600">{order._id.slice(-6)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold">Status:</span>
            <span className="capitalize px-3 py-1 rounded-full bg-gray-100 text-gray-800 border border-gray-300 text-sm font-medium">
              {order.status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-semibold">Order Date:</span>
            <span>{new Date(order.createdAt).toLocaleString()}</span>
          </div>
        </div>
        <hr className="my-6" />
        <div className="mb-4">
          <span className="font-semibold">Shipping Address:</span>
          <div className="ml-4 text-sm text-gray-600">
            {order.shippingAddress?.street}<br />
            {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}<br />
            {order.shippingAddress?.country}
          </div>
        </div>
        <div className="mb-4">
          <span className="font-semibold">Items:</span>
          <ul className="ml-4 list-disc">
            {order.items?.map(item => (
              <li key={item._id} className="mb-1">
                {item.product?.name} x {item.quantity} — $
                {typeof item.price === 'number' ? item.price.toFixed(2) : (item.price ? Number(item.price).toFixed(2) : '0.00')}
              </li>
            ))}
          </ul>
        </div>
        <div className="mb-4 flex justify-between items-center">
          <span className="font-semibold">Payment Method:</span> <span>{order.paymentMethod}</span>
        </div>
        <div className="mb-4 flex justify-between items-center text-lg font-bold">
          <span>Total:</span> <span className="text-orange-600">$
            {typeof order.total === 'number' ? order.total.toFixed(2) : (order.total ? Number(order.total).toFixed(2) : '0.00')}
          </span>
        </div>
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
  );
};

export default OrderDetail;
