// contexts/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';


const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);


useEffect(() => {
  console.log('Cart open state changed:', isCartOpen);
}, [isCartOpen]);


  // Add item to cart
  const addToCart = (item) => {
    setItems((prev) => {
      // Check if item already exists
      const exists = prev.find((i) => i.id === item.id);
      if (exists) return prev; // no duplicates, or you can update quantity if you want
      return [...prev, item];
    });
    setIsCartOpen(true); // open cart sidebar automatically on add
  };

  // Remove item by id
  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Calculate total price
  const getTotalPrice = () => {
    return items.reduce((total, item) => total + (item.price || 0), 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Custom hook to use the cart context easily
export const useCart = () => useContext(CartContext);
