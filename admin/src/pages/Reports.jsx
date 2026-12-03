import React, { useState, useEffect, useRef } from 'react';
import api from '../config/api';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const printRef = useRef(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const response = await api.get('/admin/reports');
        setReports(response.data.reports || []);
      } catch (err) {
        setError('Failed to fetch reports');
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const handlePrint = () => {
    if (printRef.current) {
      const printContents = printRef.current.innerHTML;
      const originalContents = document.body.innerHTML;
      document.body.innerHTML = printContents;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload();
    }
  };

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-blue-900">Analytics Reports</h1>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Print
        </button>
      </div>
      {loading ? (
        <p className="text-blue-700">Loading reports...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : reports.length === 0 ? (
        <p className="text-blue-700">No reports available.</p>
      ) : (
        <div ref={printRef} className="bg-white p-4 rounded shadow">
          {reports.map((report) => (
            <div key={report.id} className="mb-6 border-b border-blue-200 pb-4">
              <h2 className="text-xl font-semibold text-blue-800 mb-2">{report.title}</h2>
              {/* Replace below with actual report content rendering */}
              <p className="text-blue-700">Report data goes here...</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reports;
