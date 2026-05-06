import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';
import ProductCard from '../components/product/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All Products');

    const categories = [
        'Sunscreen',
        'Suncream',
        'Skin Care',
        'Serums',
        'Hair Care',
        'Facewash',
        'Creams',
        'All Products'
    ];

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`${API_URL}/products`);
                setProducts(response.data);
            } catch (error) {
                console.error('Fetch Products Error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = selectedCategory === 'All Products'
        ? products
        : products.filter(p => {
            if (selectedCategory === 'Skin Care') {
                return p.category === 'Serums' || p.category === 'Creams';
            }
            if (selectedCategory === 'Sunscreen') {
                return p.productName.toLowerCase().includes('sunblock');
            }
            if (selectedCategory === 'Suncream') {
                return p.productName.toLowerCase().includes('sunblock') || p.productName.toLowerCase().includes('bb cream');
            }
            return p.category === selectedCategory;
        });

    return (
        <div className="w-full">
            {/* Category Navigation Bar */}
            <section className="w-full h-11 bg-white flex items-center justify-start md:justify-center border overflow-hidden">
                <ul className="flex font-light w-full overflow-x-auto whitespace-nowrap items-center px-4 md:px-0 md:justify-center scrollbar-hide space-x-4 md:space-x-0">
                    {categories.map((cat) => (
                        <li
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`mx-[10px] cursor-pointer hover:font-medium flex-shrink-0 text-sm ${selectedCategory === cat ? 'font-bold' : ''}`}
                        >
                            {cat}
                        </li>
                    ))}
                </ul>
            </section>

            {/* Title Bar */}
            <div className="flex items-center justify-center text-xl md:text-2xl bg-sky-700 h-16 md:h-24 text-white uppercase tracking-widest font-bold">
                {selectedCategory}
            </div>

            <div className="max-w-7xl mx-auto px-8 py-12">
                <div className="flex justify-between items-center mb-12 border-b border-gray-100 pb-4">
                    <h2 className="text-xl font-bold tracking-[0.2em] uppercase text-gray-800">
                        Showing: {selectedCategory}
                    </h2>
                    <p className="text-sm text-gray-500 uppercase tracking-widest">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
                    </p>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                    </div>
                ) : (
                    <>
                        {filteredProducts.length === 0 ? (
                            <div className="text-center py-20 bg-gray-50 rounded-xl">
                                <p className="text-gray-400 text-lg">No products found in this category.</p>
                                <button
                                    onClick={() => setSelectedCategory('All Products')}
                                    className="mt-4 text-sky-700 font-bold hover:underline"
                                >
                                    Browse All Products
                                </button>
                            </div>
                        ) : (
                            <div id="product-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                                {filteredProducts.map(product => (
                                    <ProductCard key={product._id} product={product} />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Shop;
