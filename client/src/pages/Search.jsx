import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../config/api';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Example: you may want to adjust the API endpoint and params
      const res = await api.get(`/products?search=${encodeURIComponent(query)}`);
      setResults(res.data);
    } catch (err) {
      setError('No results found.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-main pt-24 pb-8 flex flex-col items-center">
      <form onSubmit={handleSearch} className="mb-8 w-full max-w-xl flex gap-2">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search for products..."
          className="flex-1 px-4 py-2 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-orange-500 text-white rounded-r-lg hover:bg-orange-600 transition-colors"
        >
          Search
        </button>
      </form>
      {loading && <div>Loading...</div>}
      {error && <div className="text-red-500 mb-4">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {results.map(product => (
          <div key={product._id} className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
            <img src={product.thumbnail || '/placeholder.png'} alt={product.name} className="w-32 h-32 object-cover rounded mb-2" />
            <div className="font-bold text-lg mb-1">{product.name}</div>
            <div className="text-gray-600 mb-2">${product.price?.toFixed(2)}</div>
            <button
              className="mt-auto bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
              onClick={() => navigate(`/products/${product._id}`)}
            >
              View Product
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Search;
