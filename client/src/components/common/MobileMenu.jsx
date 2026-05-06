import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';
import { useAuth } from '../../context/AuthContext';

const MobileMenu = () => {
    const { isOpen, activeType, closeSidebar } = useSidebar();
    const { isAdmin } = useAuth();
    const navigate = useNavigate();

    if (activeType !== 'menu') return null;

    const handleAdminClick = () => {
        closeSidebar();
        if (isAdmin) {
            navigate('/admin');
        } else {
            navigate('/admin/login');
        }
    };

    return (
        <>
            <div
                className={`fixed inset-0 z-40 bg-black/5 backdrop-blur-[1px] ${isOpen ? '' : 'hidden'}`}
                onClick={closeSidebar}
            ></div>

            <div
                className={`fixed top-0 left-0 w-72 h-full bg-black text-white z-50 sidebar-transition ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            >
                <div className="p-8 flex justify-end">
                    <button onClick={closeSidebar} className="text-2xl">✕</button>
                </div>
                <ul className="px-8 space-y-6 mt-10">
                    <li className="border-b border-white/10 pb-4">
                        <Link to="/" onClick={closeSidebar} className="text-sm font-light tracking-[0.3em] uppercase block">Home</Link>
                    </li>
                    <li className="border-b border-white/10 pb-4">
                        <Link to="/shop" onClick={closeSidebar} className="text-sm font-light tracking-[0.3em] uppercase block">Shop</Link>
                    </li>
                    <li className="border-b border-white/10 pb-4">
                        <Link to="/contact" onClick={closeSidebar} className="text-sm font-light tracking-[0.3em] uppercase block">Contact Us</Link>
                    </li>
                    <li className="border-b border-white/10 pb-4">
                        <button
                            onClick={handleAdminClick}
                            className="text-sm font-light tracking-[0.3em] uppercase block text-left w-full"
                        >
                            Admin
                        </button>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default MobileMenu;
