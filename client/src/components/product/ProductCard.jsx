import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = async () => {
        const res = await addToCart(product);
        if (res?.requireLogin) {
            alert('Please Login First');
        }
    };

    const getImagePath = (path) => {
        if (!path) return '/Images/placeholder.png';
        if (path.startsWith('http')) return path;
        const normalized = path.startsWith('/') ? path : `/${path}`;
        if (normalized.startsWith('/Images/')) return normalized;
        return `/Images${normalized}`;
    };

    return (
        <div className="flex flex-col items-center">
            <Link to={`/product/${product._id}`}>
                <div className="relative w-40 lg:w-48 h-56 lg:h-64 rounded-lg overflow-hidden group">
                    <img
                        className="w-full h-full object-cover drop-shadow-2xl rounded-lg transition-opacity duration-500"
                        src={getImagePath(product.image)}
                        alt={product.productName}
                    />
                    <img
                        src={getImagePath(product.image)}
                        className="drop-shadow-2xl rounded-lg object-cover absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        alt=""
                    />
                </div>
                <span className="block mt-4 text-left font-semibold text-sm md:text-base line-clamp-2 w-40 lg:w-48">
                    {product.productName}
                </span>
                <div className="flex items-center space-x-2 text-left">
                    <span className="text-gray-400 line-through">Rs.1000.00</span>
                    <span className="text-green-600">Rs.{product.price}.00</span>
                </div>
            </Link>
            <button
                onClick={handleAddToCart}
                className="w-40 lg:w-48 mt-3 border rounded py-1 hover:bg-black hover:text-white bg-cyan-50 transition"
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
