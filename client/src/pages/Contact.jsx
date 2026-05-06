import React, { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../context/AuthContext';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            alert('Please fill in all required fields');
            return;
        }
        try {
            const response = await axios.post(`${API_URL}/contact`, formData);
            if (response.status === 200 || response.status === 201) {
                setShowSuccess(true);
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => {
                    setShowSuccess(false);
                }, 4000);
            }
        } catch (error) {
            console.error('Contact error:', error);
            alert('Failed to send message');
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-8 py-12 relative">
            {/* Success Notification */}
            {showSuccess && (
                <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-bounce">
                    <div className="bg-white text-blue-600 p-6 rounded-2xl shadow-2xl border-2 border-blue-50 backdrop-blur-md">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                                ✉️
                            </div>
                            <div>
                                <h4 className="font-black uppercase tracking-widest text-sm">Message Sent!</h4>
                                <p className="text-[10px] text-blue-400 mt-1 uppercase tracking-tighter font-medium">Thank you for reaching out. We'll get back to you soon.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold tracking-[0.2em] uppercase mb-4">Contact Us</h1>
                <p className="text-gray-500 tracking-widest uppercase text-xs">We'd love to hear from you</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h3 className="text-lg font-bold tracking-[0.2em] uppercase mb-8 pb-2 border-b-2 border-indigo-500 inline-block">Get in Touch</h3>
                    <div className="space-y-6">
                        <div>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Address</p>
                            <p className="text-sm">Plot 28-A, Block Phase 2, Johar Town, Lahore</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Email</p>
                            <p className="text-sm">info@loyi.pk</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Phone</p>
                            <p className="text-sm">+92 370 9446326</p>
                        </div>
                    </div>
                </div>

                <div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input
                            type="text"
                            placeholder="YOUR NAME"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full p-4 border-b border-gray-200 outline-none focus:border-black transition"
                        />
                        <input
                            type="email"
                            placeholder="EMAIL ADDRESS"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full p-4 border-b border-gray-200 outline-none focus:border-black transition"
                        />
                        <textarea
                            placeholder="YOUR MESSAGE"
                            rows="4"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full p-4 border-b border-gray-200 outline-none focus:border-black transition resize-none"
                        ></textarea>
                        <button className="w-full bg-black text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gray-800 transition">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
