import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const { adminLogin, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAdmin) {
            navigate('/admin');
        }
    }, [isAdmin, navigate]);

    // Clear form fields when component mounts (after logout)
    useEffect(() => {
        setEmail('');
        setPassword('');
        setError('');
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await adminLogin(email, password);
            if (res.success) {
                navigate('/admin');
            } else {
                setError(res.message);
            }
        } catch (err) {
            setError('An error occurred during authentication');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative">
            {/* Close Button */}
            <button
                onClick={() => navigate('/')}
                className="absolute top-8 right-8 text-2xl font-light hover:rotate-90 transition-transform duration-300 text-gray-400 hover:text-black"
                title="Return to Storefront"
            >
                ✕
            </button>

            <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
                <div className="flex justify-center mb-6">
                    <img src="/Images/logo.png" alt="Logo" className="h-20 w-auto" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">
                    Admin Portal
                </h2>
                <p className="mt-2 text-sm text-gray-400 font-medium tracking-widest uppercase">
                    Authorized Access Only
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-10 px-6 shadow-2xl rounded-[2rem] sm:px-10 border border-gray-100">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold uppercase tracking-widest border border-red-100">
                                {error}
                            </div>
                        )}
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="appearance-none block w-full px-4 py-4 border border-gray-100 rounded-2xl shadow-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-300 text-sm font-medium"
                                placeholder="Admin Email"
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-1">
                                Password
                            </label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none block w-full px-4 py-4 border border-gray-100 rounded-2xl shadow-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all duration-300 text-sm font-medium"
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-2xl shadow-lg text-xs font-black uppercase tracking-[0.3em] text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-all duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1'}`}
                            >
                                {loading ? 'Authenticating...' : 'Sign In'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-100"></div>
                            </div>
                            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest text-gray-300">
                                <span className="px-4 bg-white">Protected Area</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
