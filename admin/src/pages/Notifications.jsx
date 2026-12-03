import React, { useState, useEffect } from 'react';
import api from '../config/api';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const response = await api.get('/notifications');
        setNotifications(response.data.notifications || []);
      } catch (err) {
        setError('Failed to fetch notifications');
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Notifications</h1>
      {loading ? (
        <p className="text-blue-700">Loading notifications...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : notifications.length === 0 ? (
        <p className="text-blue-700">No new notifications.</p>
      ) : (
        <ul className="list-disc list-inside text-blue-700">
          {notifications.map((notification) => (
            <li key={notification.id}>{notification.message}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;
