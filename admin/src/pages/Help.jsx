import React from 'react';

const Help = () => {
  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Help Center</h1>
      <p className="text-blue-700">Find help and support resources here.</p>
      <ul className="list-disc list-inside text-blue-700 mt-4">
        <li>FAQ</li>
        <li>Contact Support</li>
        <li>User Guides</li>
        <li>Troubleshooting</li>
      </ul>
    </div>
  );
};

export default Help;
