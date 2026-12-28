import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';
import { cartTotal, isProduct, itemLimit } from '../utils/shop.js';

export const SHOP_STORAGE_KEY = 'fintrack-shop-v1';
const CartContext = createContext(null);
const emptyState = { products: {}, cart: {}, favorites: [], orders: [] };

function restoreShop() {
  const saved = readStorage(SHOP_STORAGE_KEY, emptyState);
  const products = Object.fromEntries(Object.values(saved.products ?? {}).filter(isProduct).map((product) => [product.id, product]));
  const cart = Object.fromEntries(Object.entries(saved.cart ?? {}).filter(([id, quantity]) => products[id] && Number.isInteger(quantity) && quantity > 0 && itemLimit(products[id]) > 0).map(([id, quantity]) => [id, Math.min(quantity, itemLimit(products[id]))]));
  const favorites = Array.isArray(saved.favorites) ? [...new Set(saved.favorites.filter((id) => products[id]))] : [];
  const orders = Array.isArray(saved.orders) ? saved.orders.filter((order) => order && typeof order.id === 'string' && typeof order.userId === 'string' && typeof order.date === 'string' && Array.isArray(order.items) && order.items.length && order.items.every((item) => isProduct(item.product) && Number.isInteger(item.quantity) && item.quantity > 0) && Number.isFinite(order.total)) : [];
  return { products, cart, favorites, orders };
}

export function shopReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const product = action.product;
      if (!isProduct(product) || !itemLimit(product)) return state;
      const quantity = Math.min((state.cart[product.id] ?? 0) + 1, itemLimit(product));
      return { ...state, products: { ...state.products, [product.id]: product }, cart: { ...state.cart, [product.id]: quantity } };
    }
    case 'REMOVE_FROM_CART': {
      const cart = { ...state.cart }; delete cart[action.id];
      return { ...state, cart };
    }
    case 'CLEAR_CART':
      return Object.keys(state.cart).length ? { ...state, cart: {} } : state;
    case 'SET_QUANTITY': {
      const product = state.products[action.id];
      if (!product || !state.cart[action.id] || !Number.isInteger(action.quantity) || action.quantity < 1) return state;
      return { ...state, cart: { ...state.cart, [action.id]: Math.min(action.quantity, itemLimit(product)) } };
    }
    case 'TOGGLE_FAVORITE': {
      if (!isProduct(action.product)) return state;
      const { product } = action;
      return { ...state, products: { ...state.products, [product.id]: product }, favorites: state.favorites.includes(product.id) ? state.favorites.filter((id) => id !== product.id) : [...state.favorites, product.id] };
    }
    case 'PLACE_ORDER': {
      if (!action.userId || !Object.keys(state.cart).length) return state;
      const items = Object.entries(state.cart).map(([id, quantity]) => ({ product: state.products[id], quantity }));
      const order = { id: action.id, userId: action.userId, date: action.date, items, total: cartTotal(items) };
      return { ...state, cart: {}, orders: [order, ...state.orders] };
    }
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, undefined, restoreShop);
  const [storageAvailable, setStorageAvailable] = useReducer((_previous, value) => value, true);
  useEffect(() => { setStorageAvailable(writeStorage(SHOP_STORAGE_KEY, state)); }, [state]);
  const addToCart = useCallback((product) => dispatch({ type: 'ADD_TO_CART', product }), []);
  const removeFromCart = useCallback((id) => dispatch({ type: 'REMOVE_FROM_CART', id }), []);
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR_CART' }), []);
  const setQuantity = useCallback((id, quantity) => dispatch({ type: 'SET_QUANTITY', id, quantity }), []);
  const toggleFavorite = useCallback((product) => dispatch({ type: 'TOGGLE_FAVORITE', product }), []);
  const placeOrder = useCallback((userId) => dispatch({ type: 'PLACE_ORDER', userId: String(userId), id: crypto.randomUUID(), date: new Date().toISOString() }), []);
  const items = useMemo(() => Object.entries(state.cart).map(([id, quantity]) => ({ product: state.products[id], quantity })), [state.cart, state.products]);
  const favorites = useMemo(() => state.favorites.map((id) => state.products[id]), [state.favorites, state.products]);
  const value = useMemo(() => ({ items, favorites, favoriteIds: state.favorites, quantities: state.cart, orders: state.orders, total: cartTotal(items), count: items.reduce((sum, item) => sum + item.quantity, 0), addToCart, removeFromCart, clearCart, setQuantity, toggleFavorite, placeOrder, storageAvailable }), [items, favorites, state, addToCart, removeFromCart, clearCart, setQuantity, toggleFavorite, placeOrder, storageAvailable]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('Shop components must be inside CartProvider');
  return context;
}
