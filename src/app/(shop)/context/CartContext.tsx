"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/src/lib/supabase/client";
import type { CartContextType, CartItem, Product } from "@/src/types/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "tinytrends-cart";
const CART_EVENT = "tinytrends-cart-change";
const EMPTY_CART = "[]";
let volatileSnapshot: string | null = null;

const CartContext = createContext<CartContextType | undefined>(undefined);

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;

  const item = value as Partial<CartItem>;

  return (
    typeof item.id === "number" &&
    typeof item.name === "string" &&
    typeof item.cost === "number" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    typeof item.price === "number"
  );
}

function getCartSnapshot() {
  if (volatileSnapshot !== null) return volatileSnapshot;

  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_CART;
  } catch {
    return EMPTY_CART;
  }
}

function getServerCartSnapshot() {
  return EMPTY_CART;
}

function subscribeToCart(onStoreChange: () => void) {
  const onStorageChange = () => {
    volatileSnapshot = null;
    onStoreChange();
  };

  window.addEventListener("storage", onStorageChange);
  window.addEventListener(CART_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStorageChange);
    window.removeEventListener(CART_EVENT, onStoreChange);
  };
}

function parseCart(snapshot: string): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  const snapshot = JSON.stringify(items);

  try {
    window.localStorage.setItem(STORAGE_KEY, snapshot);
    volatileSnapshot = null;
  } catch {
    // Keep a session-only copy when browser storage is unavailable.
    volatileSnapshot = snapshot;
  }

  window.dispatchEvent(new Event(CART_EVENT));
}

function updateCart(update: (items: CartItem[]) => CartItem[]) {
  writeCart(update(parseCart(getCartSnapshot())));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const snapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  const items = useMemo(() => parseCart(snapshot), [snapshot]);

  useEffect(() => {
    const supabase = createClient();
    let isActive = true;

    // Clear any old browser cart when the page opens without a signed-in user.
    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (isActive && !error && !data.session) {
          writeCart([]);
        }
      })
      .catch(() => {
        // Keep the cart if the session check fails temporarily.
      });

    // Clear the browser cart immediately when the user signs out.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        writeCart([]);
      }
    });

    return () => {
      isActive = false;
      subscription.unsubscribe();
    };
  }, []);

  const requireAuthentication = useCallback(
    async (nextPath: string) => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;
        if (data.session?.user) return true;
      } catch (error) {
        console.error("Could not check the current session", error);
      }

      const safeNext =
        nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : "/";

      router.push(`/login?next=${encodeURIComponent(safeNext)}`);
      return false;
    },
    [router],
  );

  const addToCart = useCallback(
    async (product: Product) => {
      if (!product.available) return;
      if (!(await requireAuthentication("/shop"))) return;

      const discount = Math.min(100, Math.max(0, product.discount ?? 0));
      const price = product.cost * (1 - discount / 100);

      updateCart((current) => {
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          return current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }

        return [...current, { ...product, price, quantity: 1 }];
      });
    },
    [requireAuthentication],
  );

  const increaseQty = useCallback((id: number) => {
    updateCart((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decreaseQty = useCallback((id: number) => {
    updateCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((id: number) => {
    updateCart((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => writeCart([]), []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      addToCart,
      increaseQty,
      decreaseQty,
      removeFromCart,
      clearCart,
      requireAuthentication,
    }),
    [
      items,
      itemCount,
      subtotal,
      addToCart,
      increaseQty,
      decreaseQty,
      removeFromCart,
      clearCart,
      requireAuthentication,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
