import { useWishlist } from '../../context/WishlistContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import PlaceholderImage from '../../components/PlaceholderImage';
import { useState } from 'react';

const WishlistImage = ({ url, alt }) => {
  const [showPlaceholder, setShowPlaceholder] = useState(!url);
  
  // Function to get the correct image URL
  const getImageUrl = (img) => {
    if (!img) return '';
    // Handle different image URL formats
    if (typeof img === 'string') return img;
    if (img.url) return img.url;
    if (img[0]?.url) return img[0].url;
    return '';
  };
  
  const imageUrl = getImageUrl(url);
  
  return (
    <div className="relative w-full h-56">
      {!imageUrl || showPlaceholder ? (
        <PlaceholderImage className="w-full h-56 rounded-t-3xl" />
      ) : (
        <img
          src={imageUrl}
          alt={alt}
          className="w-full h-56 object-cover rounded-t-3xl"
          onError={() => setShowPlaceholder(true)}
          onLoad={() => setShowPlaceholder(false)}
        />
      )}
    </div>
  );
};

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your wishlist is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Browse products and add your favorites to your wishlist.
            </p>
            <Link
              to="/products"
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-black px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Wishlist</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <div key={product._id} className="bg-white rounded-3xl shadow-xl overflow-hidden relative border border-orange-100 hover:shadow-2xl transition-all duration-300">
              <button
                onClick={() => removeFromWishlist(product._id)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full border border-orange-200 bg-white shadow-lg hover:bg-red-100 text-red-500 transition-all duration-300"
                aria-label="Remove from wishlist"
              >
                <Trash2 className="h-5 w-5" />
              </button>
              <Link to={`/products/${product._id}`}>
                <WishlistImage url={product.image} alt={product.name} />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl text-orange-500 font-extrabold">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <button
          onClick={clearWishlist}
          className="mt-8 text-white hover:text-red-500 transition-colors text-lg font-semibold"
        >
          Clear Wishlist
        </button>
      </div>
    </div>
  );
};

export default Wishlist; 