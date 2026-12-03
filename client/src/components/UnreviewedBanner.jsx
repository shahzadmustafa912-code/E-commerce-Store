import React from 'react';

const UnreviewedBanner = ({ onReview, orderId }) => (
  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 flex items-center justify-between mb-4">
    <div className="text-yellow-800 font-semibold">
      You have a delivered order that has not been reviewed yet.
    </div>
    <button
      className="ml-4 px-4 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 font-semibold transition"
      onClick={() => onReview(orderId)}
    >
      Review Now
    </button>
  </div>
);

export default UnreviewedBanner;
