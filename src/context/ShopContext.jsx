import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  addProductToCart,
  changeCartItemQuantity,
  getCartItemCount,
  removeProductFromCart
} from '../utils/cartUtils';

const CART_STORAGE_KEY = 'kr5-react-shop-cart';
const FAVORITES_STORAGE_KEY = 'kr5-react-shop-favorites';
const THEME_STORAGE_KEY = 'kr5-react-shop-theme';

const ShopContext = createContext(null);

function readCartFromStorage() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) {
      return [];
    }
    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) {
      return [];
    }
    return parsedCart.filter(
      (item) =>
        item &&
        Number.isFinite(item.productId) &&
        Number.isFinite(item.price) &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function readFavoritesFromStorage() {
  try {
    const savedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!savedFavorites) {
      return [];
    }
    const parsedFavorites = JSON.parse(savedFavorites);
    if (!Array.isArray(parsedFavorites)) {
      return [];
    }
    return parsedFavorites
      .map((id) => Number(id))
      .filter((id) => Number.isFinite(id));
  } catch {
    return [];
  }
}

function readThemeFromStorage() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  return savedTheme === 'dark' ? 'dark' : 'light';
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(readCartFromStorage);
  const [favoriteIds, setFavoriteIds] = useState(readFavoritesFromStorage);
  const [themeMode, setThemeMode] = useState(readThemeFromStorage);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, themeMode);
  }, [themeMode]);

  const cartCount = useMemo(() => getCartItemCount(cart), [cart]);

  function showNotification(message, severity = 'success') {
    setNotification({ message, severity });
  }

  function clearNotification() {
    setNotification(null);
  }

  function addToCart(product) {
    if (!product || !product.isAvailable) {
      return;
    }
    setCart((prevCart) => addProductToCart(prevCart, product));
    showNotification(`Товар «${product.title}» добавлен в корзину.`);
  }

  function increaseQuantity(productId) {
    setCart((prevCart) => changeCartItemQuantity(prevCart, productId, 1));
  }

  function decreaseQuantity(productId) {
    setCart((prevCart) => changeCartItemQuantity(prevCart, productId, -1));
  }

  function removeFromCart(productId) {
    setCart((prevCart) => removeProductFromCart(prevCart, productId));
  }

  function clearCart() {
    setCart([]);
  }

  function toggleFavorite(productId) {
    const isCurrentlyFavorite = favoriteIds.includes(productId);

    setFavoriteIds((prevIds) =>
      isCurrentlyFavorite
        ? prevIds.filter((id) => id !== productId)
        : [...prevIds, productId]
    );

    showNotification(
      isCurrentlyFavorite
        ? 'Товар удалён из избранного.'
        : 'Товар добавлен в избранное.',
      isCurrentlyFavorite ? 'info' : 'success'
    );
  }

  function toggleTheme() {
    setThemeMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }

  const value = {
    cart,
    cartCount,
    favoriteIds,
    themeMode,
    notification,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    toggleTheme,
    showNotification,
    clearNotification
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop должен использоваться внутри ShopProvider.');
  }
  return context;
}
