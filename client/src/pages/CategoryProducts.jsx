import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../config/api';
import { ShoppingBag, Star, Truck } from 'lucide-react';

const CategoryProducts = () => {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCategoryAndProducts = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get(`/categories/${id}`),
          api.get(`/products?category=${id}`)
        ]);
        setCategory(catRes.data);
        setProducts(prodRes.data.data || []);
      } catch (err) {
        setError('Failed to fetch category or products.');
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryAndProducts();
  }, [id]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center bg-gradient-main pt-24 pb-8">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-xl p-8">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-600 py-8">{error}</div>
        ) : !category ? (
          <div className="text-center py-8">Category not found.</div>
        ) : (
          <>
            <div className="flex items-center gap-4 mb-8">
              <ShoppingBag className="text-orange-500 w-10 h-10" />
              <h1 className="text-3xl font-extrabold text-gradient">{category.name}</h1>
            </div>
            {category.description && <p className="mb-6 text-gray-600 text-lg">{category.description}</p>}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {products.length === 0 ? (
                <div className="col-span-3 text-center text-gray-400">No products in this category yet.</div>
              ) : (
                products.map(product => (
                  <div key={product._id} className="relative bg-gradient-to-tr from-orange-50 to-orange-100 rounded-xl shadow-lg p-6 flex flex-col items-center group hover:scale-105 transition">
                    <img src={product.images?.[0]?.url || '/placeholder.png'} alt={product.name} className="w-24 h-24 object-cover rounded-full mb-3 border-4 border-orange-200 group-hover:border-orange-400 transition" />
                    <h2 className="text-lg font-bold text-orange-700 mb-1">{product.name}</h2>
                    <p className="text-gray-500 mb-1 line-clamp-2 text-center">{product.description}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-semibold text-gray-700">{product.ratings || 0}</span>
                    </div>
                    <span className="font-bold text-xl text-orange-600 mb-2">${product.price?.toFixed(2)}</span>
                    <Link to={`/products/${product._id}`} className="inline-block px-4 py-1 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition">View</Link>
                  </div>
                ))
              )}
            </div>
          </>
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
  );
};

export default CategoryProducts;
