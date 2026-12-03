import React, { useState, useEffect } from 'react';
import api from '../config/api';

const Insights = () => {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        setLoading(true);
        const response = await api.get('/admin/insights');
        setInsights(response.data.insights || []);
      } catch (err) {
        setError('Failed to fetch insights');
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Insights</h1>
      {loading ? (
        <p className="text-blue-700">Loading insights...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : insights.length === 0 ? (
        <p className="text-blue-700">No insights available.</p>
      ) : (
        <div className="space-y-6 text-blue-700">
          {insights.map((insight) => (
            <div key={insight.id} className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold text-blue-800 mb-2">{insight.title || 'Insight'}</h2>
              <p>{insight.insight || insight.description || 'No details available.'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Insights;
