import React, { createContext, useContext, useState } from 'react';

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeType, setActiveType] = useState(null); // 'menu', 'search', 'auth', 'cart'

    const openSidebar = (type) => {
        setActiveType(type);
        setIsOpen(true);
    };

    const closeSidebar = () => {
        setIsOpen(false);
        setActiveType(null);
    };

    const toggleAuthMode = (mode) => {
        // This is handled within the Auth sidebar component
    };

    return (
        <SidebarContext.Provider value={{ isOpen, activeType, openSidebar, closeSidebar }}>
            {children}
        </SidebarContext.Provider>
    );
};

export const useSidebar = () => useContext(SidebarContext);
