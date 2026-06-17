"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type CartItem = {
  id: number;
  title: string;
  image: string;
  category: string;
  price: number;
  quantity: number;
};

type CartType = {
  cart: CartItem[];
  wishlist: number[];
  cartTotal: number;
  totalQuantity: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeFromCart: (id: number) => void;
  toggleWishlist: (id: number) => void;
  inCart: (id: number) => boolean;
  inWishlist: (id: number) => boolean;
};

const CartContext = createContext<CartType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx)
    return {
      cart: [],
      wishlist: [],
      cartTotal: 0,
      totalQuantity: 0,
      addToCart: () => {},
      removeFromCart: () => {},
      toggleWishlist: () => {},
      inCart: () => false,
      inWishlist: () => false,
    };
  return ctx;
}

function getSavedJson<T>(key: string, fallback: T) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => getSavedJson("cart", []));
  const [wishlist, setWishlist] = useState<number[]>(() =>
    getSavedJson("wishlist", []),
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const value = {
    cart,
    wishlist,
    cartTotal,
    totalQuantity,
    addToCart: (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((cartItem) => cartItem.id === item.id);
        if (existing) {
          return prev.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + quantity }
              : cartItem,
          );
        }
        return [...prev, { ...item, quantity }];
      });
    },
    removeFromCart: (id: number) =>
      setCart((prev) => prev.filter((item) => item.id !== id)),
    toggleWishlist: (id: number) =>
      setWishlist((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      ),
    inCart: (id: number) => cart.some((item) => item.id === id),
    inWishlist: (id: number) => wishlist.includes(id),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
