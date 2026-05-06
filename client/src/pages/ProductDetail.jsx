import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [activeImage, setActiveImage] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get(`${API_URL}/products/${id}`);
                setProduct(response.data);
                // Set first image as active
                if (response.data.images && response.data.images.length > 0) {
                    setActiveImage(response.data.images[0]);
                } else {
                    setActiveImage(response.data.image);
                }
            } catch (error) {
                console.error('Fetch Product Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        if (!product) return;
        const res = await addToCart(product, quantity);
        if (res?.requireLogin) {
            alert('Please Login First');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen animate-pulse uppercase tracking-widest">
            Loading...
        </div>
    );

    if (!product) return <div className="text-center py-20">Product not found</div>;

    const originalPrice = Math.round(product.price * 1.7);
    const discountPercent = "70%";

    const getImagePath = (path) => {
        if (!path) return '/Images/placeholder.png';
        if (path.startsWith('http')) return path;
        const normalized = path.startsWith('/') ? path : `/${path}`;
        if (normalized.startsWith('/Images/')) return normalized;
        return `/Images${normalized}`;
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
            {/* Breadcrumbs */}
            <div className="mb-8 text-[11px] uppercase tracking-[0.2em] text-gray-400">
                <Link to="/" className="hover:text-black transition">Home</Link>
                <span className="mx-2">/</span>
                <Link to="/shop" className="hover:text-black transition">{product.category}</Link>
                <span className="mx-2">/</span>
                <span className="text-black font-bold">{product.productName}</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-16">
                {/* Left: Image Gallery */}
                <div className="lg:w-1/2 space-y-4">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white group cursor-zoom-in aspect-square">
                        <img
                            src={getImagePath(activeImage)}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            alt={product.productName}
                        />
                        <div className="absolute top-6 left-6">
                            <span className="px-5 py-2 bg-black/80 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-[0.3em] rounded-full border border-white/20">
                                {product.category}
                            </span>
                        </div>
                    </div>

                    {/* Thumbnails */}
                    {product.images && product.images.length > 1 && (
                        <div className="flex gap-4">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-black scale-105' : 'border-transparent hover:border-gray-300'
                                        }`}
                                >
                                    <img src={getImagePath(img)} className="w-full h-full object-cover" alt="" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right: Details */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight leading-tight">
                                {product.productName}
                            </h1>
                            <div className="flex items-center gap-6">
                                <span className="text-gray-400 line-through text-xl">Rs.{originalPrice}.00</span>
                                <span className="text-3xl font-black text-red-600">Rs.{product.price}.00</span>
                                <span className="px-4 py-1 bg-orange-500 text-white text-[11px] font-black rounded-full tracking-widest uppercase">
                                    -{discountPercent}
                                </span>
                            </div>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="space-y-6 pt-4">
                            <div className="flex items-center gap-12">
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-4">Quantity</p>
                                    <div className="flex items-center w-36 bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                                        <button
                                            onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                            className="flex-1 py-4 text-gray-500 hover:text-black hover:bg-gray-100 transition text-lg"
                                        >-</button>
                                        <span className="w-10 text-center text-sm font-bold">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(q => q + 1)}
                                            className="flex-1 py-4 text-gray-500 hover:text-black hover:bg-gray-100 transition text-lg"
                                        >+</button>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-gray-800 transform hover:-translate-y-1 transition-all shadow-2xl active:scale-[0.98]"
                            >
                                Add to Bag
                            </button>
                        </div>

                        {/* Product Info Table */}
                        <div className="space-y-4 py-8 border-y border-gray-100">
                            <div className="flex text-xs">
                                <span className="w-32 font-bold text-gray-400 uppercase tracking-[0.2em]">Availability:</span>
                                <span className="text-green-600 font-bold uppercase tracking-widest">In Stock</span>
                            </div>
                            <div className="flex text-xs">
                                <span className="w-32 font-bold text-gray-400 uppercase tracking-[0.2em]">SKU:</span>
                                <span className="text-gray-900 font-bold">L-{product._id.substr(-6).toUpperCase()}</span>
                            </div>
                            <div className="flex text-xs">
                                <span className="w-32 font-bold text-gray-400 uppercase tracking-[0.2em]">Type:</span>
                                <span className="text-gray-900 font-bold uppercase tracking-widest">{product.category}</span>
                            </div>
                        </div>

                        {/* Social Share */}
                        <div className="flex items-center gap-6">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Share via</p>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition group">
                                    <span className="text-sm font-serif italic">f</span>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition group">
                                    <span className="text-sm font-serif italic">t</span>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition group">
                                    <span className="text-sm">✉</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Description Section */}
            <div className="mt-24 bg-gray-50/50 rounded-[40px] p-12 md:p-20 border border-gray-100">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="inline-block px-10 py-4 bg-white rounded-full shadow-lg text-sm font-bold uppercase tracking-[0.3em]">
                        Product Description
                    </div>
                    <div className="space-y-6">
                        <h4 className="text-2xl font-bold text-gray-900 tracking-tight">Experience Pure Radiance</h4>
                        <p className="text-gray-600 leading-[2] text-lg font-light italic">
                            {product.description || `Discover the ultimate transformation with ${product.productName}. Carefully crafted with high-performance ingredients, this ${product.category.toLowerCase()} is designed to deliver visible results while maintaining your skin's natural balance. Perfect for all skin types seeking a refined, health glow.`}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
