import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const API_URL = 'http://localhost:5000';

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(localStorage.getItem('userId'));
    const [currentUserName, setCurrentUserName] = useState(localStorage.getItem('fullName'));
    const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');

    const login = async (email, password) => {
        try {
            const response = await axios.post(`${API_URL}/login`, { email, password });
            const data = response.data;

            localStorage.setItem('userId', data.userId);
            localStorage.setItem('fullName', data.fullName);
            setCurrentUser(data.userId);
            setCurrentUserName(data.fullName);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const adminLogin = async (email, password) => {
        try {
            const response = await axios.post(`${API_URL}/admin/login`, { email, password });
            const data = response.data;

            if (data.isAdmin) {
                localStorage.setItem('isAdmin', 'true');
                setIsAdmin(true);
                return { success: true };
            }
            return { success: false, message: 'Not an admin' };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Admin login failed' };
        }
    };

    const signup = async (fullName, email, password) => {
        try {
            await axios.post(`${API_URL}/signup`, { fullName, email, password });
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('userId');
        localStorage.removeItem('fullName');
        localStorage.removeItem('isAdmin');
        setCurrentUser(null);
        setCurrentUserName(null);
        setIsAdmin(false);
    };

    return (
        <AuthContext.Provider value={{ currentUser, currentUserName, isAdmin, login, adminLogin, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
