
"use client";

import React, { createContext, useState, useContext, useCallback, useMemo } from 'react';
import type { CartItem, Product } from '@/lib/types';
import { useToast } from './use-toast';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, selectedColor?: string) => void;
  removeFromCart: (productId: string, selectedColor?: string) => void;
  updateQuantity: (productId: string, quantity: number, selectedColor?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  discountedTotal: number;
  applyCoupon: (code: string) => void;
  discount: number;
  couponCode: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();
  const [couponCode, setCouponCode] = useState<string>('');
  const [discount, setDiscount] = useState<number>(0);

  const addToCart = useCallback((product: Product, selectedColor?: string) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.id === product.id && item.selectedColor === selectedColor
      );
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1, selectedColor }];
    });
    toast({
        title: "Added to cart",
        description: `${product.name} ${selectedColor ? `(${selectedColor})` : ''} has been added to your cart.`,
    });
  }, [toast]);

  const removeFromCart = useCallback((productId: string, selectedColor?: string) => {
    setCartItems(prevItems => prevItems.filter(item => 
      !(item.id === productId && item.selectedColor === selectedColor)
    ));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number, selectedColor?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedColor);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId && item.selectedColor === selectedColor 
            ? { ...item, quantity } 
            : item
        )
      );
    }
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setCouponCode('');
    setDiscount(0);
  }, []);

  const applyCoupon = useCallback((code: string) => {
    const lowerCaseCode = code.toLowerCase();
    if (lowerCaseCode === 'techspherex') {
      setCouponCode(code);
      setDiscount(0.5); // 50% discount
      toast({
        title: "Coupon Applied!",
        description: "You've got a 50% discount!",
      });
    } else if (lowerCaseCode === 'cherry') {
      setCouponCode(code);
      setDiscount(1); // 100% discount
      toast({
        title: "Coupon Applied!",
        description: "Congratulations! You've got a 100% discount!",
      });
    } else {
      setCouponCode('');
      setDiscount(0);
      toast({
        variant: "destructive",
        title: "Invalid Coupon",
        description: "The coupon code you entered is not valid.",
      });
    }
  }, [toast]);

  const cartCount = useMemo(() => cartItems.reduce((count, item) => count + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [cartItems]);
  const discountedTotal = useMemo(() => cartTotal * (1 - discount), [cartTotal, discount]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal, discountedTotal, applyCoupon, discount, couponCode }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
