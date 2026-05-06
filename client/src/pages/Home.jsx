import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth, API_URL } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Home = () => {
    const { addToCart } = useCart();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`${API_URL}/products`);
                setProducts(response.data);
            } catch (error) {
                console.error('Fetch Home Products Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = async (product) => {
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

    const renderProduct = (p) => {
        // Base image path from DB
        const mainImage = getImagePath(p.image);

        // Try to guess hover image if it ends with .png or .jpeg
        let hoverImage = mainImage;
        if (mainImage.endsWith('.png')) {
            hoverImage = mainImage.replace('.png', ' 1.png');
        } else if (mainImage.endsWith('.jpeg')) {
            hoverImage = mainImage.replace('.jpeg', ' 1.png'); // Most hover images are .png
        }

        return (
            <div key={p._id} className="flex flex-col items-center">
                <Link to={`/product/${p._id}`}>
                    <div className="relative group">
                        <img
                            className="drop-shadow-2xl h-55 w-40 md:h-85 md:w-68 rounded-lg transition-opacity duration-500 max-w-full"
                            src={mainImage}
                            alt={p.productName}
                        />
                        <img
                            src={hoverImage}
                            className="drop-shadow-2xl h-55 w-40 md:h-85 md:w-68 rounded-lg object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                            alt=""
                        />
                    </div>
                    <span className="block mt-4 text-left font-bold text-sm md:text-base">{p.productName}</span>
                    <div className="flex items-center space-x-2 text-left">
                        <span className="text-gray-400 line-through">Rs.1000.00</span>
                        <span className="text-green-600 font-bold text-sm md:text-base">Rs.{p.price}.00</span>
                    </div>
                </Link>
                <button
                    onClick={() => handleAddToCart(p)}
                    className="w-full mt-3 border rounded py-1 hover:bg-black hover:text-white transition duration-500"
                >
                    Add to Cart
                </button>
            </div>
        );
    };

    const getCategoryProducts = (cat) => {
        return products.filter(p => p.category === cat).slice(0, 5); // Show top 5 for home page
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen animate-pulse text-xl tracking-widest uppercase">Loading products...</div>;
    }

    return (
        <div className="w-full">
            {/* HERO SECTION */}
            <section className="w-full">
                <div id="shop" className="flex flex-wrap">
                    <Link to="/shop">
                        <img className="hidden md:block w-full" src="/Images/img1.jpeg" alt="Hero Banner" />
                    </Link>
                    <Link to="/shop">
                        <img className="md:hidden w-full" src="/Images/vertical .jpeg" alt="Hero Banner Mobile" />
                    </Link>
                </div>

                {/* SERUMS */}
                <div className="flex items-center justify-center flex-wrap">
                    <Link to="/shop">
                        <img className="mx-auto mt-7 max-w-full" src="/Images/img2.jpeg" width="1169" alt="Serums Banner" />
                    </Link>
                </div>

                <div className="flex flex-row justify-center items-center gap-2 md:space-x-6 mt-11 flex-wrap px-4">
                    {getCategoryProducts('Serums').map(p => renderProduct(p))}
                </div>
            </section>

            {/* FACEWASH */}
            <section className="w-full">
                <div className="flex items-center justify-center flex-wrap">
                    <Link to="/shop">
                        <img className="mt-8 max-w-full" src="/Images/Facewash.jpeg" width="1169" alt="Facewash Banner" />
                    </Link>
                </div>
                <div className="flex flex-row justify-center items-center gap-2 md:space-x-6 mt-11 flex-wrap px-4">
                    {getCategoryProducts('Facewash').map(p => renderProduct(p))}
                </div>
            </section>

            {/* CREAMS */}
            <section className="w-full">
                <div className="flex items-center justify-center flex-wrap">
                    <Link to="/shop">
                        <img className="mt-8 max-w-full" src="/Images/Creams.jpeg" width="1169" alt="Creams Banner" />
                    </Link>
                </div>
                <div className="flex flex-row justify-center items-center gap-2 md:space-x-6 mt-11 flex-wrap px-4">
                    {getCategoryProducts('Creams').map(p => renderProduct(p))}
                </div>
            </section>

            {/* HAIRCARE */}
            <section className="w-full">
                <div className="flex items-center justify-center flex-wrap">
                    <Link to="/shop">
                        <img className="mt-8 max-w-full" src="/Images/HairCare.jpeg" width="1169" alt="Haircare Banner" />
                    </Link>
                </div>
                <div className="flex flex-row justify-center items-center gap-2 md:space-x-6 mt-11 flex-wrap px-4">
                    {getCategoryProducts('Hair Care').map(p => renderProduct(p))}
                </div>
            </section>

            {/* SUNSCREEN */}
            <section className="w-full">
                <div className="flex items-center justify-center flex-wrap">
                    <Link to="/shop">
                        <img className="mt-8 max-w-full" src="/Images/Sunscreen.jpeg" width="1169" alt="Sunscreen Banner" />
                    </Link>
                </div>
                <div className="flex flex-row justify-center items-center gap-2 md:space-x-6 mt-11 flex-wrap px-4">
                    {getCategoryProducts('Sunscreen').map(p => renderProduct(p))}
                </div>
            </section>
        </div>
    );
};

export default Home;
