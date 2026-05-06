import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        productName: '',
        category: 'Serums',
        price: '',
        image: '',
        link: ''
    });

    useEffect(() => {
        if (!isAdmin) {
            navigate('/admin/login');
        } else {
            loadProducts();
        }
    }, [isAdmin, navigate]);

    const loadProducts = async () => {
        try {
            const response = await axios.get(`${API_URL}/products`);
            setProducts(response.data);
        } catch (error) {
            console.error('Load products error:', error);
        }
    };

    const openModal = (product = null) => {
        setEditingProduct(product);
        if (product) {
            setFormData({
                productName: product.productName,
                category: product.category,
                price: product.price,
                image: product.image,
                link: product.link || ''
            });
        } else {
            setFormData({
                productName: '',
                category: 'Serums',
                price: '',
                image: '',
                link: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = editingProduct ? `${API_URL}/products/${editingProduct._id}` : `${API_URL}/products`;
        const method = editingProduct ? 'put' : 'post';
        try {
            await axios[method](url, formData);
            alert('Product Saved!');
            setIsModalOpen(false);
            loadProducts();
        } catch (error) {
            alert('Error saving product');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await axios.delete(`${API_URL}/products/${id}`);
            loadProducts();
        } catch (error) {
            alert('Error deleting product');
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Responsive Navigation */}
            <nav className="bg-white shadow px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <img src="/Images/logo.png" alt="Logo" className="h-6 sm:h-8" />
                    <span className="text-sm sm:text-xl font-bold border-l pl-2 sm:pl-4 border-gray-300">Admin Dashboard</span>
                </div>
                <div>
                    <button
                        onClick={() => { logout(); navigate('/'); }}
                        className="text-red-500 font-bold text-xs sm:text-sm tracking-widest hover:text-red-700"
                    >
                        LOGOUT
                    </button>
                </div>
            </nav>

            <div className="container mx-auto px-3 sm:px-6 py-4 sm:py-8">
                {/* Responsive Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-8 gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Product Management</h2>
                    <button
                        onClick={() => openModal()}
                        className="bg-black text-white px-3 sm:px-4 py-2 rounded shadow hover:bg-gray-800 transition text-sm sm:text-base w-full sm:w-auto"
                    >
                        + Add New Product
                    </button>
                </div>

                {/* Desktop Table View (hidden on mobile and tablet) */}
                <div className="hidden lg:block bg-white shadow-md rounded-lg overflow-hidden">
                    <table className="min-w-full leading-normal">
                        <thead>
                            <tr>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Image</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Product Name</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Price</th>
                                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(p => (
                                <tr key={p._id}>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <img className="w-10 h-10 rounded-full object-cover" src={p.image} alt="" />
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <p className="text-gray-900 whitespace-no-wrap">{p.productName}</p>
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                                            <span className="absolute inset-0 bg-green-200 opacity-50 rounded-full"></span>
                                            <span className="relative">{p.category}</span>
                                        </span>
                                    </td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">Rs.{p.price}</td>
                                    <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                        <button onClick={() => openModal(p)} className="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                                        <button onClick={() => deleteProduct(p._id)} className="text-red-600 hover:text-red-900">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile & Tablet Card View (visible on small and medium screens) */}
                <div className="lg:hidden space-y-4">
                    {products.map(p => (
                        <div key={p._id} className="bg-white shadow-md rounded-lg p-4">
                            <div className="flex items-start space-x-4">
                                <img className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0" src={p.image} alt={p.productName} />
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">{p.productName}</h3>
                                    <div className="mt-1 flex items-center gap-2">
                                        <span className="inline-block px-2 py-1 text-xs font-semibold text-green-900 bg-green-200 rounded-full">
                                            {p.category}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-lg font-bold text-gray-900">Rs. {p.price}</p>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <button
                                    onClick={() => openModal(p)}
                                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteProduct(p._id)}
                                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-red-700 transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Responsive Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-4 sm:p-8 rounded-lg shadow-xl w-full max-w-lg mx-4">
                        <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Product Name</label>
                                <input
                                    value={formData.productName}
                                    onChange={e => setFormData({ ...formData, productName: e.target.value })}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:ring-2 focus:ring-black"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:ring-2 focus:ring-black"
                                >
                                    {['Serums', 'Facewash', 'Creams', 'Hair Care', 'Sunscreen', 'Suncream'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Price (Rs)</label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:ring-2 focus:ring-black"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 text-sm font-bold mb-2">Image Path</label>
                                <input
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight outline-none focus:ring-2 focus:ring-black"
                                    placeholder="Images/..."
                                    required
                                />
                            </div>
                            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-4 mt-4 sm:mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 order-2 sm:order-1"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 order-1 sm:order-2"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
