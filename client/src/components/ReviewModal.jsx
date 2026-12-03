import React, { useState, useEffect } from 'react';
import api from '../config/api';

const ReviewModal = ({ open, onClose, products, orderId, onReviewSubmitted }) => {
  const [reviews, setReviews] = useState(products.map(p => ({ product: p._id, rating: 5, comment: '' })));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Reset reviews state when products change
  useEffect(() => {
    setReviews(products.map(p => ({ product: p._id, rating: 5, comment: '' })));
  }, [products]);

  if (!open) return null;

  const handleRating = (idx, value) => {
    setReviews(reviews => reviews.map((r, i) => i === idx ? { ...r, rating: value } : r));
  };

  const handleComment = (idx, value) => {
    setReviews(reviews => reviews.map((r, i) => i === idx ? { ...r, comment: value } : r));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      for (let i = 0; i < reviews.length; i++) {
        const review = reviews[i];
        await api.post('/reviews', {
          product: review.product,
          order: orderId,
          rating: review.rating,
          comment: review.comment,
        });
      }
      onReviewSubmitted();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-lg relative">
        <button className="absolute right-4 top-4 text-gray-500 hover:text-red-500" onClick={onClose}>&times;</button>
        <h2 className="text-2xl font-bold mb-4">Review Your Products</h2>
        {error && <div className="text-red-600 mb-2">{error}</div>}
        {(!products || products.length === 0) ? (
          <div className="text-gray-500 text-center">No products to review.</div>
        ) : (
          <form onSubmit={handleSubmit}>
            {products.map((product, idx) => {
              const review = reviews[idx] || { rating: 5, comment: '' };
              return (
                <div key={product._id} className="mb-6 border-b pb-4">
                  <div className="flex items-center gap-4 mb-2">
                    <img src={product.thumbnail || '/placeholder.png'} alt={product.name || 'Product'} className="w-14 h-14 object-cover rounded" />
                    <span className="font-semibold">{product.name || 'Product'}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    {[1,2,3,4,5].map(star => (
                      <button
                        key={star}
                        type="button"
                        className={`text-2xl ${review.rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                        onClick={e => { e.preventDefault(); handleRating(idx, star); }}
                      >★</button>
                    ))}
                  </div>
                  <textarea
                    className="w-full border rounded p-2"
                    placeholder="Write your review..."
                    value={review.comment}
                    onChange={e => handleComment(idx, e.target.value)}
                    rows={2}
                  />
                </div>
              );
            })}
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-2 rounded font-bold mt-2 hover:bg-orange-600 transition-colors"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Reviews'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default ReviewModal;
