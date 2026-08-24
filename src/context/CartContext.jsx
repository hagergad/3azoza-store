import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "3azoza:cart";

const CartContext = createContext(null);

function readStoredCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function sameLine(a, productId, color) {
  return a.productId === productId && a.color === color;
}

/**
 * CartProvider
 * Persists cart line items ({ productId, color, quantity }) to
 * localStorage and shares them (plus helper methods) app-wide.
 * Product details (name/price/image/etc.) are always resolved live
 * from products.json wherever the cart is displayed, so this only
 * stores the minimal selection state.
 */
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // localStorage may be unavailable (private mode, etc.) — fail silently
    }
  }, [cartItems]);

  const addToCart = (productId, color, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => sameLine(item, productId, color));
      if (existing) {
        return prev.map((item) =>
          sameLine(item, productId, color)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, color, quantity }];
    });
  };

  const updateQuantity = (productId, color, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId, color);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        sameLine(item, productId, color) ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId, color) => {
    setCartItems((prev) => prev.filter((item) => !sameLine(item, productId, color)));
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cartItems,
    cartCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}