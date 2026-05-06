import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminLoginModal = ({ isOpen, onClose }) => {
    const { adminLogin } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await adminLogin(email, password);
        if (res.success) {
            onClose();
            navigate('/admin');
        } else {
            alert(res.message);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-[100]">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md relative">
                <button onClick={onClose} className="absolute top-2 right-4 text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Admin Login</h2>
                    <p className="text-gray-500 text-sm">Enter your admin credentials</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="shadow border rounded w-full py-2 px-3 text-gray-700 outline-none"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="shadow border rounded w-full py-2 px-3 text-gray-700 outline-none"
                            required
                        />
                    </div>
                    <button type="submit" className="bg-black text-white font-bold py-2 px-4 rounded w-full hover:bg-gray-800 transition">Sign In</button>
                </form>
            </div>
        </div>
    );
};

export default AdminLoginModal;
