"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import { canPurchaseBook } from "@/lib/rental";
import { getBookUnitPrice, resolvePriceOption } from "@/lib/pricing";
import type { Book, CartLineItem, PriceOption } from "@/lib/types";

import {
  addToCart,
  clearCart,
  getCartServerSnapshot,
  getCartSnapshot,
  removeFromCart,
  setCartPriceOption,
  setCartQuantity,
  subscribeToCart,
} from "./cart-store";
import { usePracticeMode } from "./practice-mode";

interface CartContextValue {
  itemCount: number;
  items: CartLineItem[];
  subtotal: number;
  isHydrated: boolean;
  /** Falso en el modo Shopify mientras el carrito real no esté habilitado. */
  isEnabled: boolean;
  add: (bookId: string, quantity?: number, priceOption?: PriceOption) => void;
  setQuantity: (bookId: string, quantity: number) => void;
  setPriceOption: (bookId: string, priceOption: PriceOption) => void;
  remove: (bookId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  children,
  books,
  enabled = true,
}: {
  children: ReactNode;
  /** Índice mínimo que el servidor entrega al cliente. */
  books: Book[];
  enabled?: boolean;
}) {
  const snapshot = useSyncExternalStore(subscribeToCart, getCartSnapshot, getCartServerSnapshot);
  const practice = usePracticeMode();

  // El catálogo de Shopify mantiene la compra cerrada; el recorrido guiado
  // enciende el carrito de práctica solo mientras está en marcha.
  const isEnabled = enabled || practice.isActive;

  const bookIndex = useMemo(() => {
    const index = new Map(books.map((book) => [book.id, book]));
    if (practice.book) index.set(practice.book.id, practice.book);
    return index;
  }, [books, practice.book]);

  const items = useMemo<CartLineItem[]>(() => {
    if (!isEnabled) return [];

    return snapshot.items.flatMap((line) => {
      const book = bookIndex.get(line.bookId);
      if (!book || !canPurchaseBook(book)) return [];

      const priceOption = resolvePriceOption(book, line.priceOption);
      const unitPrice = getBookUnitPrice(book, priceOption);

      return [
        {
          ...line,
          book,
          priceOption,
          unitPrice,
          lineTotal: unitPrice * line.quantity,
        },
      ];
    });
  }, [snapshot.items, bookIndex, isEnabled]);

  const itemCount = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);

  const subtotal = useMemo(() => items.reduce((total, item) => total + item.lineTotal, 0), [items]);

  const add = useCallback(
    (bookId: string, quantity?: number, priceOption?: PriceOption) => {
      if (!isEnabled) return;
      const book = bookIndex.get(bookId);
      if (book) addToCart(book, quantity, priceOption);
    },
    [isEnabled, bookIndex],
  );

  const setQuantity = useCallback(
    (bookId: string, quantity: number) => {
      if (!isEnabled) return;
      setCartQuantity(bookId, quantity);
    },
    [isEnabled],
  );

  const setPriceOption = useCallback(
    (bookId: string, priceOption: PriceOption) => {
      if (!isEnabled) return;
      setCartPriceOption(bookId, priceOption);
    },
    [isEnabled],
  );

  const remove = useCallback(
    (bookId: string) => {
      if (!isEnabled) return;
      removeFromCart(bookId);
    },
    [isEnabled],
  );

  const clear = useCallback(() => {
    if (!isEnabled) return;
    clearCart();
  }, [isEnabled]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      isHydrated: snapshot.hydrated,
      isEnabled,
      add,
      setQuantity,
      setPriceOption,
      remove,
      clear,
    }),
    [
      items,
      itemCount,
      subtotal,
      snapshot.hydrated,
      isEnabled,
      add,
      setQuantity,
      setPriceOption,
      remove,
      clear,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider.");
  }
  return context;
}
