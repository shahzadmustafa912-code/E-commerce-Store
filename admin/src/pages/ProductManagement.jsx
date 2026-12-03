import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { X, Edit, Trash2, Plus, Loader2, Eye, Search, Filter, Download, Upload } from 'lucide-react';

const ProductForm = ({
  handleSubmit,
  formData,
  setFormData,
  handleInputChange,
  categories,
  editingProduct,
  formLoading,
  fileInputKey,
  setFileInputKey,
  setShowForm,
  setShowEditModal,
  setEditingProduct,
  resetForm,
}) => (
  <form onSubmit={handleSubmit} className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          required
          placeholder="Enter product name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Price ($) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          min="0.01"
          step="0.01"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          required
          placeholder="0.00"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Category <span className="text-red-500">*</span>
        </label>
        {categories.length > 0 ? (
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => {
              const categoryId = typeof category === 'object' ? category._id : category;
              const categoryName = typeof category === 'object' ? category.name : category;
              return (
                <option key={categoryId} value={categoryId}>
                  {categoryName}
                </option>
              );
            })}
          </select>
        ) : (
          <div className="text-sm p-3 bg-blue-50 rounded-lg">
            <p className="text-blue-600 mb-2">No categories found.</p>
            <a 
              href="/admin/categories"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Go to Categories Management
            </a>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Stock <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          required
          placeholder="0"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          rows="4"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          required
          placeholder="Enter product description"
        />
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Main Image
        </label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
          <div className="flex items-center justify-center">
            <label className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center">
              <Upload className="w-5 h-5 mr-2" />
              {formData.image ? 'Change Image' : 'Choose Main Image'}
              <input
                key={`main-image-${fileInputKey}`}
                type="file"
                name="image"
                onChange={handleInputChange}
                className="sr-only"
                accept="image/*"
                required={!editingProduct}
                onClick={(e) => e.target.value = null}
              />
            </label>
            <span className="ml-4 text-sm text-gray-500 truncate max-w-xs">
              {formData.image ? formData.image.name : 'No file chosen'}
            </span>
            {formData.image && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setFormData(prev => ({ ...prev, image: null }));
                  setFileInputKey(prev => prev + 1);
                }}
                className="ml-2 text-red-500 hover:text-red-700 p-1"
                title="Remove image"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          {formData.image && (
            <div className="mt-4 w-40 h-40 border rounded-lg overflow-hidden mx-auto">
              <img 
                src={typeof formData.image === 'string' ? formData.image : URL.createObjectURL(formData.image)} 
                alt="Preview" 
                className="w-full h-full object-cover"
                onLoad={(e) => {
                  if (typeof formData.image !== 'string') {
                    URL.revokeObjectURL(e.target.src);
                  }
                }}
              />
            </div>
          )}
        </div>
        
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Additional Images
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-400 transition-colors">
            <div className="flex items-center justify-center mb-4">
              <label className="cursor-pointer bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                {formData.images?.length ? 'Add More Images' : 'Choose Images'}
                <input
                  key={`additional-images-${fileInputKey}`}
                  type="file"
                  name="images"
                  multiple
                  onChange={handleInputChange}
                  className="sr-only"
                  accept="image/*"
                  onClick={(e) => e.target.value = null}
                />
              </label>
              <span className="ml-4 text-sm text-gray-500">
                {formData.images?.length ? `${formData.images.length} file(s) selected` : 'No files chosen'}
              </span>
            </div>
            
            {formData.images?.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                {Array.from(formData.images).map((file, index) => {
                  const isFile = file instanceof File || file instanceof Blob;
                  const imageUrl = isFile ? URL.createObjectURL(file) : file;
                  return (
                    <div key={index} className="relative group">
                      <div className="w-full h-32 border rounded-lg overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={`Preview ${index + 1}`}
                          className="w-full h-full object-cover"
                          onLoad={(e) => {
                            if (isFile) {
                              URL.revokeObjectURL(imageUrl);
                            }
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = [...formData.images];
                          newImages.splice(index, 1);
                          setFormData(prev => ({
                            ...prev,
                            images: newImages
                          }));
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        title="Remove image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Brand
          </label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Enter brand name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Weight (g)
          </label>
          <input
            type="number"
            name="weight"
            value={formData.weight}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SKU
          </label>
          <input
            type="text"
            name="sku"
            value={formData.sku}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Enter SKU"
          />
        </div>
      </div>

      <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Length (cm)
          </label>
          <input
            type="number"
            name="dimensions.length"
            value={formData.dimensions.length}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Width (cm)
          </label>
          <input
            type="number"
            name="dimensions.width"
            value={formData.dimensions.width}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Height (cm)
          </label>
          <input
            type="number"
            name="dimensions.height"
            value={formData.dimensions.height}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="0"
          />
        </div>
      </div>

      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags (comma separated)
        </label>
        <input
          type="text"
          name="tags"
          value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags || ''}
          onChange={handleInputChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          placeholder="tag1, tag2, tag3"
        />
      </div>
      
      <div className="md:col-span-2 flex items-center space-x-6">
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            name="isFeatured"
            checked={formData.isFeatured}
            onChange={handleInputChange}
            className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="text-sm font-medium text-gray-700">Featured Product</span>
        </label>
        
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            name="isTrending"
            checked={formData.isTrending}
            onChange={handleInputChange}
            className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <span className="text-sm font-medium text-gray-700">Trending Product</span>
        </label>
      </div>
    </div>
    
    <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
      <button
        type="button"
        onClick={() => {
          setShowForm(false);
          setShowEditModal(false);
          setEditingProduct(null);
          resetForm();
        }}
        className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors font-medium"
        disabled={formLoading}
      >
        Cancel
      </button>
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium flex items-center"
        disabled={formLoading}
      >
        {formLoading ? (
          <>
            <Loader2 className="animate-spin mr-2 h-5 w-5" />
            {editingProduct ? 'Updating...' : 'Creating...'}
          </>
        ) : editingProduct ? 'Update Product' : 'Create Product'}
      </button>
    </div>
  </form>
);

const ProductManagement = () => {
  // State management - same as original
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: 0,
    brand: '',
    weight: '',
    dimensions: {
      length: '',
      width: '',
      height: ''
    },
    sku: '',
    isFeatured: false,
    isTrending: false,
    tags: [],
    images: [],
    image: null,
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showPreview, setShowPreview] = useState(false);
  const [previewProduct, setPreviewProduct] = useState(null);
  const [fileInputKey, setFileInputKey] = useState(0);

  // Handle sorting - same as original
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Apply sorting and filtering to products - same as original
  const getSortedAndFilteredProducts = () => {
    let filteredProducts = [...products];

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filteredProducts = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.description?.toLowerCase().includes(searchLower) ||
        product.sku?.toLowerCase().includes(searchLower)
      );
    }

    // Apply category filter
    if (selectedCategory && selectedCategory !== 'all') {
      filteredProducts = filteredProducts.filter(product => 
        product.category?._id === selectedCategory || 
        product.category === selectedCategory
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      filteredProducts.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        // Handle nested properties
        if (sortConfig.key.includes('.')) {
          const keys = sortConfig.key.split('.');
          aValue = keys.reduce((obj, key) => (obj && obj[key] !== undefined) ? obj[key] : '', a);
          bValue = keys.reduce((obj, key) => (obj && obj[key] !== undefined) ? obj[key] : '', b);
        }

        // Handle different data types
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'asc' 
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        
        // Handle numbers and dates
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredProducts;
  };

  // Handle product preview - same as original
  const handlePreview = (product) => {
    setPreviewProduct(product);
    setShowPreview(true);
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/products', {
        params: {
          limit: 100,
          page: 1
        },
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      
      // Handle different response formats - same as original
      let productsData = [];
      if (response.data && Array.isArray(response.data)) {
        productsData = response.data;
      } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
        productsData = response.data.data;
      } else if (response.data && response.data.products && Array.isArray(response.data.products)) {
        productsData = response.data.products;
      }
      
      setProducts(productsData || []);
    } catch (err) {
      console.error('Error fetching products:', err);
      const errorMessage = err.response?.status === 401 
        ? 'Session expired. Please log in again.'
        : 'Failed to fetch products. Please try again later.';
      setError(errorMessage);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get('http://localhost:5000/api/categories', {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      
      // Handle different response formats - same as original
      let categoriesData = [];
      if (Array.isArray(response.data)) {
        categoriesData = response.data;
      } else if (response.data && Array.isArray(response.data.categories)) {
        categoriesData = response.data.categories;
      } else if (response.data && Array.isArray(response.data.data)) {
        categoriesData = response.data.data;
      }
      
      setCategories(categoriesData || []);
    } catch (err) {
      console.error('Error fetching categories:', err);
      const errorMessage = err.response?.status === 401 
        ? 'Session expired. Please log in again.'
        : 'Failed to fetch categories. Please try again later.';
      setError(errorMessage);
      setCategories([]);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files, type, checked } = e.target;
    
    // For file inputs, we want to prevent default to maintain control
    if (type === 'file') {
      e.preventDefault();
      
      if (files && files.length > 0) {
        console.log('File input changed:', { name, files: Array.from(files) });
        
        if (name === 'images') {
          setFormData(prev => ({
            ...prev,
            [name]: Array.from(files)
          }));
        } else if (name === 'image') {
          const file = files[0];
          if (file) {
            console.log('Setting main image:', file.name);
            setFormData(prev => ({
              ...prev,
              [name]: file
            }));
          }
        }
      }
      return; // Exit early for file inputs
    }
    
    // Handle other input types - same as original
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'number' ? parseFloat(value) || 0 : value
        }
      }));
    } else if (name === 'tags') {
      // Handle tags as comma-separated string
      const tagsArray = value.split(',').map(tag => tag.trim()).filter(Boolean);
      setFormData(prev => ({
        ...prev,
        [name]: tagsArray
      }));
    } else {
      // Handle regular input fields
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? parseFloat(value) || 0 : value
      }));
    }
  };

  const validateForm = () => {
    if (!formData.name || formData.name.trim() === '') {
      throw new Error('Product name is required');
    }
    
    if (!formData.category) {
      throw new Error('Please select a category');
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      throw new Error('Price must be greater than 0');
    }
    
    if (!formData.description || formData.description.trim() === '') {
      throw new Error('Product description is required');
    }
    
    if (formData.stock < 0) {
      throw new Error('Stock cannot be negative');
    }
    
    if (!editingProduct && (!formData.image || !formData.image.name)) {
      throw new Error('Please upload at least one image');
    }
    
    if (formData.image && formData.image instanceof File) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowedTypes.includes(formData.image.type)) {
        throw new Error('Main image must be a valid image file (JPEG, PNG, WebP, or GIF)');
      }
    }
    
    if (formData.images?.length > 0) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      for (let i = 0; i < formData.images.length; i++) {
        const file = formData.images[i];
        if (file instanceof File && !allowedTypes.includes(file.type)) {
          throw new Error(`Additional image ${i + 1} must be a valid image file (JPEG, PNG, WebP, or GIF)`);
        }
      }
    }
    
    return true;
  };

  const resetForm = () => {
    // Force file inputs to reset by updating their keys
    const newFormData = {
      name: '',
      description: '',
      price: '',
      category: '',
      stock: 0,
      brand: '',
      weight: '',
      dimensions: {
        length: '',
        width: '',
        height: ''
      },
      sku: '',
      isFeatured: false,
      isTrending: false,
      tags: [],
      images: [],
      image: null,
    };
    
    setFormData(newFormData);
    
    // Force re-render of file inputs
    setFileInputKey(prev => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        throw new Error('You must be logged in to add/edit products. Please log in again.');
      }
      
      validateForm();

      const formDataToSend = new FormData();
      
      // Handle main image
      if (formData.image && formData.image instanceof File) {
        formDataToSend.append('image', formData.image);
      }
      
      // Handle additional images
      if (formData.images?.length > 0) {
        const filesArray = formData.images instanceof FileList 
          ? Array.from(formData.images) 
          : formData.images;
        
        filesArray.forEach((file) => {
          if (file && file instanceof File) {
            formDataToSend.append('images', file);
          }
        });
      }
      
      // Add text fields
      formDataToSend.append('name', formData.name || '');
      formDataToSend.append('description', formData.description || '');
      formDataToSend.append('price', formData.price || '');
      formDataToSend.append('category', formData.category || '');
      formDataToSend.append('stock', formData.stock || 0);
      formDataToSend.append('brand', formData.brand || '');
      formDataToSend.append('weight', formData.weight || '');
      formDataToSend.append('sku', formData.sku || '');
      formDataToSend.append('isFeatured', formData.isFeatured ? 'true' : 'false');
      formDataToSend.append('isTrending', formData.isTrending ? 'true' : 'false');
      
      // Handle dimensions
      if (formData.dimensions) {
        const dimensions = {
          length: parseFloat(formData.dimensions.length) || 0,
          width: parseFloat(formData.dimensions.width) || 0,
          height: parseFloat(formData.dimensions.height) || 0
        };
        formDataToSend.append('dimensions', JSON.stringify(dimensions));
      }
      
      // Handle tags
      if (Array.isArray(formData.tags) && formData.tags.length > 0) {
        const tagsString = formData.tags.filter(tag => tag && tag.trim()).join(',');
        if (tagsString) {
          formDataToSend.append('tags', tagsString);
        }
      }

      const apiUrl = 'http://localhost:5000/api/products';
      const isEdit = !!editingProduct;
      const url = isEdit ? `${apiUrl}/${editingProduct._id}` : apiUrl;
      
      const response = await axios({
        method: isEdit ? 'put' : 'post',
        url,
        data: formDataToSend,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        timeout: 60000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      });
      
      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Failed to save product');
      }
      
      const successMessage = response.data?.message || `Product ${isEdit ? 'updated' : 'created'} successfully!`;
      toast.success(successMessage, {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
      
      resetForm();
      setEditingProduct(null);
      setShowForm(false);
      setShowEditModal(false);
      await fetchProducts();
      
    } catch (err) {
      console.error('Error saving product:', err);
      let errorMessage = 'Failed to save product';
      
      if (err.response) {
        switch (err.response.status) {
          case 400:
            errorMessage = 'Invalid data provided. Please check your input.';
            if (err.response.data.errors) {
              const errorMessages = Object.values(err.response.data.errors)
                .map(error => error.message || error.msg || error)
                .filter(Boolean);
              
              if (errorMessages.length > 0) {
                errorMessage = errorMessages.join('\n');
              }
            } else if (err.response.data.message) {
              if (err.response.data.message.includes('Invalid Signature')) {
                errorMessage = 'Image upload failed due to cloud service configuration. Please try again - the system will use local storage.';
              } else {
                errorMessage = err.response.data.message;
              }
            }
            break;
            
          case 401:
            errorMessage = 'Your session has expired. Please log in again.';
            break;
            
          case 413:
            errorMessage = 'The file(s) you are trying to upload are too large. Please reduce the file size and try again.';
            break;
            
          case 415:
            errorMessage = 'Unsupported file type. Please upload images only (JPEG, PNG, etc.).';
            break;
            
          default:
            errorMessage = err.response.data?.message || `Server error (${err.response.status})`;
        }
      } else if (err.request) {
        errorMessage = 'No response from server. Please check your connection and try again.';
      } else {
        errorMessage = err.message || 'Error setting up the request';
      }
      
      setError(errorMessage);
      toast.error(errorMessage, {
        position: 'top-right',
        autoClose: 10000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
      });
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
    setFormData({
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      category: product.category?._id || product.category || '',
      stock: product.stock || 0,
      brand: product.brand || '',
      weight: product.weight || '',
      dimensions: {
        length: product.dimensions?.length || '',
        width: product.dimensions?.width || '',
        height: product.dimensions?.height || ''
      },
      sku: product.sku || '',
      isFeatured: product.isFeatured || false,
      isTrending: product.isTrending || false,
      tags: product.tags || [],
      images: product.images || [],
      image: null,
    });
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`http://localhost:5000/api/products/${productId}`, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      console.error('Error deleting product:', err);
      const errorMessage = err.response?.status === 401 
        ? 'Session expired. Please log in again.'
        : 'Failed to delete product';
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  const AdminProductImage = ({ url, alt, className = '' }) => {
    // Handle case where url is an object (e.g., { url: '...' } or { public_id: '...', url: '...' })
    const imageUrl = (() => {
      if (!url) return null;
      if (typeof url === 'string') return url;
      if (url.url) return url.url; // Handle Cloudinary or similar object format
      if (url.public_id) return `https://res.cloudinary.com/.../${url.public_id}`; // Example for Cloudinary
      return null;
    })();
    
    if (!imageUrl) return null;
    
    // Ensure the URL is absolute
    const absoluteUrl = imageUrl.startsWith('http') 
      ? imageUrl 
      : `http://localhost:5000${imageUrl.startsWith('/') ? '' : '/'}${imageUrl}`;
    
    return (
      <div className={`relative ${className}`}>
        <img
          src={absoluteUrl}
          alt={alt || 'Product image'}
          className="h-full w-full object-cover rounded-lg"
          onError={(e) => {
            // If image fails to load, remove the broken image
            e.target.style.display = 'none';
          }}
        />
      </div>
    );
  };

  // Get sorted and filtered products
  const sortedAndFilteredProducts = getSortedAndFilteredProducts();

  // Render sort indicator
  const renderSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;
    return (
      <span className="ml-1">
        {sortConfig.direction === 'asc' ? '↑' : '↓'}
      </span>
    );
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-8 w-8 mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>
            <p className="text-gray-600 mt-1">Manage your product inventory and listings</p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setEditingProduct(null);
              setShowForm(!showForm);
            }}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="w-5 h-5 mr-2" />
            {showForm ? 'Hide Form' : 'Add New Product'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Search and Filter Bar */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search Products
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  id="search"
                  placeholder="Search by name, description, or SKU"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Category
              </label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-colors"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSortConfig({ key: 'createdAt', direction: 'desc' });
                }}
                className="w-full px-4 py-3 border border-gray-300 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-gray-500 hover:text-gray-700 p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <ProductForm 
            handleSubmit={handleSubmit}
            formData={formData}
            setFormData={setFormData}
            handleInputChange={handleInputChange}
            categories={categories}
            editingProduct={editingProduct}
            formLoading={formLoading}
            fileInputKey={fileInputKey}
            setFileInputKey={setFileInputKey}
            setShowForm={setShowForm}
            setShowEditModal={setShowEditModal}
            setEditingProduct={setEditingProduct}
            resetForm={resetForm}
          />
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button 
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingProduct(null);
                    resetForm();
                  }}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ProductForm 
                handleSubmit={handleSubmit}
                formData={formData}
                setFormData={setFormData}
                handleInputChange={handleInputChange}
                categories={categories}
                editingProduct={editingProduct}
                formLoading={formLoading}
                fileInputKey={fileInputKey}
                setFileInputKey={setFileInputKey}
                setShowForm={setShowForm}
                setShowEditModal={setShowEditModal}
                setEditingProduct={setEditingProduct}
                resetForm={resetForm}
              />
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && previewProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Product Preview</h2>
                <button 
                  onClick={() => setShowPreview(false)}
                  className="text-gray-500 hover:text-gray-700 p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-6">
                <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden h-64">
                  <AdminProductImage 
                    url={previewProduct.images?.[0]} 
                    alt={previewProduct.name}
                    className="w-full h-full"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{previewProduct.name}</h3>
                  <p className="text-gray-600 mt-2">{previewProduct.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Price:</span> ${previewProduct.price}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Stock:</span> {previewProduct.stock}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Category:</span> {previewProduct.category?.name || 'N/A'}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Brand:</span> {previewProduct.brand || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Products Table */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-800">
            {sortedAndFilteredProducts.length} {sortedAndFilteredProducts.length === 1 ? 'product' : 'products'} found
          </h3>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortConfig.key}
              onChange={(e) => handleSort(e.target.value)}
              className="text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 py-1 px-2"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="stock">Stock</option>
              <option value="createdAt">Date Added</option>
            </select>
            <button
              onClick={() => handleSort(sortConfig.key)}
              className="p-1 text-gray-500 hover:text-gray-700"
              title={sortConfig.direction === 'asc' ? 'Sort ascending' : 'Sort descending'}
            >
              {sortConfig.direction === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th 
                  scope="col" 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center">
                    Product
                    {renderSortIndicator('name')}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('price')}
                >
                  <div className="flex items-center">
                    Price
                    {renderSortIndicator('price')}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('stock')}
                >
                  <div className="flex items-center">
                    Stock
                    {renderSortIndicator('stock')}
                  </div>
                </th>
                <th 
                  scope="col" 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Category
                </th>
                <th 
                  scope="col" 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('isFeatured')}
                >
                  <div className="flex items-center">
                    Status
                    {renderSortIndicator('isFeatured')}
                  </div>
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedAndFilteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <AdminProductImage 
                      url={product.images?.[0]} 
                      alt={product.name} 
                      className="h-12 w-12"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {product.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      SKU: {product.sku || 'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ${typeof product.price === 'number' ? product.price.toFixed(2) : '0.00'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock} in stock
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {product.category?.name || 'Uncategorized'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {product.isFeatured && (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                          Featured
                        </span>
                      )}
                      {product.isTrending && (
                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Trending
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex space-x-3 justify-end">
                      <button
                        onClick={() => handlePreview(product)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="Preview"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-indigo-600 hover:text-indigo-900 p-1"
                        title="Edit"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this product?')) {
                            handleDelete(product._id);
                          }
                        }}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedAndFilteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by adding a new product.'
              }
            </p>
            {!searchTerm && selectedCategory === 'all' && (
              <div className="mt-6">
                <button
                  onClick={() => {
                    resetForm();
                    setEditingProduct(null);
                    setShowForm(true);
                  }}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  <Plus className="-ml-1 mr-2 h-5 w-5" />
                  Add Product
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManagement;