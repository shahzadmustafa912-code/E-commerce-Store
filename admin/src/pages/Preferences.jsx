import React, { useState } from 'react';

const Preferences = () => {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    darkMode: false,
  });

  const handleToggle = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Settings Preferences</h1>
      <div className="space-y-6 max-w-md">
        <div className="flex items-center justify-between">
          <label className="text-blue-800 font-medium">Email Notifications</label>
          <input
            type="checkbox"
            checked={preferences.emailNotifications}
            onChange={() => handleToggle('emailNotifications')}
            className="w-5 h-5 text-blue-600 rounded"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-blue-800 font-medium">SMS Notifications</label>
          <input
            type="checkbox"
            checked={preferences.smsNotifications}
            onChange={() => handleToggle('smsNotifications')}
            className="w-5 h-5 text-blue-600 rounded"
          />
        </div>
        <div className="flex items-center justify-between">
          <label className="text-blue-800 font-medium">Dark Mode</label>
          <input
            type="checkbox"
            checked={preferences.darkMode}
            onChange={() => handleToggle('darkMode')}
            className="w-5 h-5 text-blue-600 rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default Preferences;
