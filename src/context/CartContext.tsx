import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { PokemonCard, CartItem } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (card: PokemonCard) => void;
  removeFromCart: (cardId: number) => void;
  updateQuantity: (cardId: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem('pokemon-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('pokemon-cart', JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback((card: PokemonCard) => {
    setItems(prev => {
      const existing = prev.find(item => item.card.id === card.id);
      if (existing) {
        return prev.map(item =>
          item.card.id === card.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { card, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((cardId: number) => {
    setItems(prev => prev.filter(item => item.card.id !== cardId));
  }, []);

  const updateQuantity = useCallback((cardId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cardId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.card.id === cardId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getTotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.card.price * item.quantity, 0);
  }, [items]);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotal,
        getItemCount,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}