import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSidebar } from '../../context/SidebarContext';
import { useAuth } from '../../context/AuthContext';


const Navbar = () => {
    const { openSidebar } = useSidebar();
    const { isAdmin } = useAuth();
    const navigate = useNavigate();
    const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

    const handleAdminClick = () => {
        if (isAdmin) {
            navigate('/admin');
        } else {
            navigate('/admin/login');
        }
    };

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'Shop', path: '/shop' },
        { label: 'Contact Us', path: '/contact' },
        { label: 'Admin', path: '#', onClick: handleAdminClick },
    ];

    return (
        <header className="relative">
            <nav className="w-full h-24 bg-white flex px-8 items-center justify-between border-b border-gray-100">
                <ul className="md:flex hidden space-x-8">
                    {navItems.map((item) => (
                        <li key={item.label} className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-gray-500 cursor-pointer transition-colors">
                            {item.path.startsWith('#') ? (
                                <button onClick={item.onClick}>{item.label}</button>
                            ) : (
                                <Link to={item.path}>{item.label}</Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="md:hidden">
                    <button onClick={() => openSidebar('menu')} className="text-2xl">☰</button>
                </div>

                <div className="flex items-center justify-center">
                    <Link to="/">
                        <img src="/Images/logo.png" className="h-16 md:h-20 w-auto object-contain" alt="Logo" />
                    </Link>
                </div>

                <div className="flex items-center gap-6">
                    <button onClick={() => openSidebar('search')} className="hover:opacity-60 transition-opacity">
                        <img src="/Images/search.png" height="20" width="20" alt="Search" />
                    </button>
                    <button onClick={() => openSidebar('auth')} className="hover:opacity-60 transition-opacity">
                        <img src="/Images/user.png" height="20" width="20" alt="Account" />
                    </button>
                    <button onClick={() => openSidebar('cart')} className="hover:opacity-60 transition-opacity">
                        <img src="/Images/shopping-cart.png" height="20" width="20" alt="Cart" />
                    </button>
                </div>
            </nav>


        </header>
    );
};

export default Navbar;
