import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth, API_URL } from './AuthContext';
import { useSidebar } from './SidebarContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const { openSidebar } = useSidebar();
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const fetchCart = useCallback(async () => {
        if (!currentUser) {
            setCartItems([]);
            return;
        }
        try {
            const response = await axios.get(`${API_URL}/cart/${currentUser}`);
            setCartItems(response.data);
        } catch (error) {
            console.error('Fetch Cart Error:', error);
        }
    }, [currentUser]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addToCart = async (product, quantity = 1) => {
        if (!currentUser) {
            return { success: false, requireLogin: true };
        }
        try {
            const response = await axios.post(`${API_URL}/cart/add`, {
                userId: currentUser,
                productId: product._id,
                size: 'Standard',
                quantity: quantity
            });
            if (response.status === 200) {
                await fetchCart();
                openSidebar('cart');
                return { success: true };
            }
        } catch (error) {
            console.error('Add to Cart Error:', error);
        }
        return { success: false };
    };

    const updateQuantity = async (productId, size, newQuantity) => {
        if (!currentUser) return;
        try {
            const response = await axios.post(`${API_URL}/cart/update`, {
                userId: currentUser,
                productId: productId,
                size: size,
                quantity: newQuantity
            });
            if (response.status === 200) {
                await fetchCart();
            }
        } catch (error) {
            console.error('Update Quantity Error:', error);
        }
    };

    const removeFromCart = async (productId, size) => {
        await updateQuantity(productId, size, 0);
    };

    const checkout = async () => {
        if (!currentUser || cartItems.length === 0) return { success: false };
        try {
            const response = await axios.post(`${API_URL}/order`, {
                userId: currentUser,
                items: cartItems.map(item => ({
                    productId: item.productId._id,
                    productName: item.productId.productName,
                    quantity: item.quantity,
                    price: item.productId.price,
                    size: item.size
                }))
            });
            if (response.status === 200 || response.status === 201) {
                await fetchCart();
                return {
                    success: true,
                    orderId: response.data.orderId,
                    totalAmount: response.data.totalAmount
                };
            }
        } catch (error) {
            console.error('Checkout Error:', error);
        }
        return { success: false };
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.productId.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            updateQuantity,
            removeFromCart,
            checkout,
            isCartOpen,
            setIsCartOpen,
            fetchCart,
            getCartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
