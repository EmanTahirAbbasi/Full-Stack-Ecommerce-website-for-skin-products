import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';
import { useAuth, API_URL } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import axios from 'axios';

const Sidebar = () => {
    const navigate = useNavigate();
    const { isOpen, activeType, closeSidebar, openSidebar } = useSidebar();
    const { currentUser, currentUserName, login, logout, signup } = useAuth();
    const { cartItems, updateQuantity, removeFromCart, checkout, getCartTotal } = useCart();

    const [authMode, setAuthMode] = useState('LOGIN'); // 'LOGIN' or 'REGISTER'
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searchSuggestions, setSearchSuggestions] = useState([]);
    const [searchCategory, setSearchCategory] = useState('All Categories');

    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [regName, setRegName] = useState('');
    const [regEmail, setRegEmail] = useState('');
    const [regPassword, setRegPassword] = useState('');

    const [showOrderSuccess, setShowOrderSuccess] = useState(false);
    const [showRegSuccess, setShowRegSuccess] = useState(false);
    const [showLoginSuccess, setShowLoginSuccess] = useState(false);
    const [orderId, setOrderId] = useState('');
    const [orderTotal, setOrderTotal] = useState(0);

    // Clear form fields when sidebar closes
    useEffect(() => {
        if (!isOpen) {
            setLoginEmail('');
            setLoginPassword('');
            setRegName('');
            setRegEmail('');
            setRegPassword('');
        }
    }, [isOpen]);

    // Clear form fields when switching between login and register
    useEffect(() => {
        setLoginEmail('');
        setLoginPassword('');
        setRegName('');
        setRegEmail('');
        setRegPassword('');
    }, [authMode]);

    // Search Logic
    useEffect(() => {
        if (searchQuery.trim().length === 0) {
            setSearchSuggestions([]);
            return;
        }
        const timeout = setTimeout(async () => {
            try {
                const response = await axios.get(`${API_URL}/products/search?q=${searchQuery}`);
                setSearchSuggestions(response.data);
            } catch (error) {
                console.error('Search Error:', error);
            }
        }, 300);
        return () => clearTimeout(timeout);
    }, [searchQuery]);

    const handlePerformSearch = async () => {
        try {
            const response = await axios.get(`${API_URL}/products/search?q=${searchQuery}`);
            setSearchResults(response.data);
        } catch (error) {
            console.error('Perform Search Error:', error);
        }
    };

    const handleLoginSubmit = async () => {
        const res = await login(loginEmail, loginPassword);
        if (res.success) {
            setShowLoginSuccess(true);
            setTimeout(() => {
                setShowLoginSuccess(false);
                closeSidebar();
            }, 3000);
        } else {
            alert(res.message);
        }
    };

    const handleRegisterSubmit = async () => {
        const res = await signup(regName, regEmail, regPassword);
        if (res.success) {
            setShowRegSuccess(true);
            setTimeout(() => {
                setShowRegSuccess(false);
                setAuthMode('LOGIN');
            }, 3000);
        } else {
            alert(res.message);
        }
    };

    const handleCheckoutSubmit = async () => {
        const res = await checkout();
        if (res.success) {
            setOrderId(res.orderId);
            setOrderTotal(res.totalAmount || 0);
            setShowOrderSuccess(true);
            setTimeout(() => {
                setShowOrderSuccess(false);
                closeSidebar();
            }, 4000);
        } else {
            alert('Checkout failed');
        }
    };

    const getImagePath = (path) => {
        if (!path) return '/Images/placeholder.png';
        if (path.startsWith('http')) return path;
        const normalized = path.startsWith('/') ? path : `/${path}`;
        if (normalized.startsWith('/Images/')) return normalized;
        return `/Images${normalized}`;
    };

    if (activeType === 'menu') return null; // Handled by MobileMenu

    return (
        <>
            {/* Registration Success Popup */}
            {showRegSuccess && (
                <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-bounce">
                    <div className="bg-white text-blue-600 p-6 rounded-2xl shadow-2xl border-2 border-blue-50 backdrop-blur-md">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                                🎉
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-widest text-sm">Account Created!</h4>
                                <p className="text-[10px] text-blue-400 mt-1 uppercase tracking-tighter font-medium">Welcome to Loyi. Please sign in.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Login Success Popup */}
            {showLoginSuccess && (
                <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-bounce">
                    <div className="bg-white text-blue-600 p-6 rounded-2xl shadow-2xl border-2 border-blue-50 backdrop-blur-md">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                                🔐
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-widest text-sm">Signed In Successfully!</h4>
                                <p className="text-[10px] text-blue-400 mt-1 uppercase tracking-tighter font-medium">Accessing your luxury experience.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Order Success Popup */}
            {showOrderSuccess && (
                <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-bounce">
                    <div className="bg-white text-blue-600 p-6 rounded-2xl shadow-2xl border-2 border-blue-50 backdrop-blur-md">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                                ✨
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-widest text-sm">Order Placed Successfully!</h4>
                                <p className="text-[10px] text-blue-400 mt-1 uppercase tracking-tighter font-medium">Order ID: {orderId}</p>
                                <p className="text-[12px] text-blue-600 mt-2 font-black uppercase tracking-widest">Amount: Rs.{orderTotal}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-black/5 backdrop-blur-[1px] ${isOpen ? '' : 'hidden'}`}
                onClick={closeSidebar}
            ></div>

            {/* Right Sidebar */}
            <div
                className={`fixed top-0 right-0 w-full sm:w-[400px] h-full bg-white shadow-[0_0_50px_rgba(0,0,0,0.1)] z-50 sidebar-transition ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Search Content */}
                {activeType === 'search' && (
                    <div className="flex flex-col h-full">
                        <div className="p-8 flex justify-between items-center">
                            <h3 className="text-sm font-bold tracking-[0.3em] text-black uppercase">Search Site</h3>
                            <button onClick={closeSidebar} className="text-2xl font-light hover:rotate-90 transition-transform duration-300">✕</button>
                        </div>
                        <div className="px-8 flex-1 mt-10">
                            <div>
                                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Category</p>
                                <select
                                    value={searchCategory}
                                    onChange={(e) => setSearchCategory(e.target.value)}
                                    className="w-full bg-transparent border-b border-gray-200 py-2 text-sm appearance-none outline-none focus:border-black"
                                >
                                    <option>All Categories</option>
                                    <option>Serums</option>
                                    <option>Facewash</option>
                                </select>
                            </div>
                            <div className="mt-8 relative">
                                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Find your product</p>
                                <input
                                    type="text"
                                    placeholder="Type here..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full p-4 border-b border-gray-200 focus:border-black transition-colors outline-none text-sm placeholder-gray-400 font-light tracking-wide"
                                />
                                {searchSuggestions.length > 0 && (
                                    <div className="absolute w-full bg-white shadow-lg z-50 max-h-60 overflow-y-auto">
                                        {searchSuggestions.map(product => (
                                            <div
                                                key={product._id}
                                                className="p-3 hover:bg-gray-50 cursor-pointer flex items-center border-b border-gray-100 last:border-0"
                                                onClick={() => {
                                                    navigate(`/product/${product._id}`);
                                                    closeSidebar();
                                                }}
                                            >
                                                <img src={getImagePath(product.image)} className="w-8 h-8 object-cover rounded mr-3" alt="" />
                                                <div>
                                                    <p className="text-xs font-bold text-gray-800">{product.productName}</p>
                                                    <p className="text-[10px] text-gray-500">Rs.{product.price}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="p-8">
                            <button
                                onClick={handlePerformSearch}
                                className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-all">
                                Perform Search
                            </button>
                            {searchResults.length > 0 && (
                                <div className="mt-4 space-y-4">
                                    {searchResults.map(product => (
                                        <div key={product._id} className="flex items-center justify-between border-b pb-2">
                                            <div className="flex items-center cursor-pointer" onClick={() => {
                                                navigate(`/product/${product._id}`);
                                                closeSidebar();
                                            }}>
                                                <img src={getImagePath(product.image)} className="w-12 h-12 object-cover rounded mr-3" alt="" />
                                                <div>
                                                    <p className="text-xs font-bold hover:underline">{product.productName}</p>
                                                    <p className="text-[10px] text-gray-500">Rs.{product.price}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Auth Content */}
                {activeType === 'auth' && (
                    <div className="flex flex-col h-full">
                        <div className="p-8 flex justify-between items-center">
                            <h3 className="text-sm font-bold tracking-[0.3em] text-black uppercase">
                                {currentUser ? 'MY ACCOUNT' : authMode}
                            </h3>
                            <button onClick={closeSidebar} className="text-2xl font-light hover:rotate-90 transition-transform">✕</button>
                        </div>

                        {currentUser ? (
                            <div className="px-8 flex-1 flex flex-col justify-center space-y-6 text-center">
                                <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-6">
                                    <span className="text-4xl">👤</span>
                                </div>
                                <h3 className="text-xl font-bold mb-2 uppercase tracking-wide">Welcome</h3>
                                <p className="text-lg font-light mb-8">{currentUserName || 'User'}</p>
                                <button
                                    onClick={() => { logout(); alert('Logged out successfully'); }}
                                    className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition shadow-md"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <>
                                {authMode === 'LOGIN' ? (
                                    <div className="px-8 flex-1 flex flex-col justify-center space-y-8">
                                        <input type="email" placeholder="EMAIL ADDRESS" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full p-4 border-b border-gray-200 outline-none text-sm font-light" />
                                        <input type="password" placeholder="PASSWORD" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="w-full p-4 border-b border-gray-200 outline-none text-sm font-light" />
                                        <div className="text-right">
                                            <button className="text-[10px] uppercase tracking-widest text-gray-400">Forgot Password?</button>
                                        </div>
                                        <button onClick={handleLoginSubmit} className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase">Sign In</button>
                                        <p className="text-center text-[11px] tracking-widest text-gray-500">
                                            NEW TO LOYI? <button onClick={() => setAuthMode('REGISTER')} className="text-black font-bold underline">CREATE ACCOUNT</button>
                                        </p>
                                    </div>
                                ) : (
                                    <div className="px-8 flex-1 flex flex-col justify-center space-y-8">
                                        <input type="text" placeholder="FIRST NAME" value={regName} onChange={(e) => setRegName(e.target.value)} className="w-full p-4 border-b border-gray-200 outline-none text-sm font-light" />
                                        <input type="email" placeholder="EMAIL ADDRESS" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="w-full p-4 border-b border-gray-200 outline-none text-sm font-light" />
                                        <input type="password" placeholder="PASSWORD" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} className="w-full p-4 border-b border-gray-200 outline-none text-sm font-light" />
                                        <button onClick={handleRegisterSubmit} className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase">Register</button>
                                        <p className="text-center text-[11px] tracking-widest text-gray-500">
                                            HAVE AN ACCOUNT? <button onClick={() => setAuthMode('LOGIN')} className="text-black font-bold underline">LOGIN HERE</button>
                                        </p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {/* Cart Content */}
                {activeType === 'cart' && (
                    <div className="flex flex-col h-full">
                        <div className="p-8 flex justify-between items-center border-b border-gray-50">
                            <h3 className="text-sm font-bold tracking-[0.3em] text-black uppercase">Your Bag ({cartItems.length})</h3>
                            <button onClick={closeSidebar} className="text-2xl font-light">✕</button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {cartItems.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full space-y-4">
                                    <div className="w-12 h-[1px] bg-gray-200"></div>
                                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400">Empty</p>
                                    <div class="w-12 h-[1px] bg-gray-200"></div>
                                </div>
                            ) : (
                                cartItems.map(item => (
                                    <div key={`${item.productId._id}-${item.size}`} className="flex items-center justify-between border-b pb-4">
                                        <div className="flex items-center space-x-4">
                                            <img src={getImagePath(item.productId.image)} className="w-16 h-16 object-cover rounded" alt="" />
                                            <div>
                                                <p className="text-sm font-bold">{item.productId.productName}</p>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <button onClick={() => updateQuantity(item.productId._id, item.size, item.quantity - 1)} className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs hover:bg-gray-200 transition">-</button>
                                                    <span className="text-xs text-gray-500 font-medium">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.productId._id, item.size, item.quantity + 1)} className="w-5 h-5 flex items-center justify-center bg-gray-100 rounded text-xs hover:bg-gray-200 transition">+</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <p className="text-sm font-semibold">Rs.{item.productId.price * item.quantity}</p>
                                            <button onClick={() => removeFromCart(item.productId._id, item.size)} className="text-gray-400 hover:text-red-600 transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-8 border-t border-gray-50 bg-gray-50/50">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gray-400">Subtotal</span>
                                <span className="text-xl font-black tracking-tighter text-black">Rs.{getCartTotal()}</span>
                            </div>
                            <button onClick={closeSidebar} className="w-full bg-white border border-black text-black py-4 text-xs font-bold tracking-[0.2em] uppercase mb-3 hover:bg-black hover:text-white transition-all duration-300">Continue Shopping</button>
                            {cartItems.length > 0 && (
                                <button onClick={handleCheckoutSubmit} className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition-all duration-300 shadow-xl">Checkout</button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Sidebar;
