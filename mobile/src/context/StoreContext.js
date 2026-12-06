import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient, { TOKEN_KEY, USER_KEY } from '../api/client';

const CART_KEY = 'orea_mobile_cart_v1';
const FAV_KEY = 'orea_mobile_favorites_v1';

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [catalogVersion, setCatalogVersion] = useState(0);

  // Hydrate auth session, cart, and favorites on launch
  useEffect(() => {
    const hydrate = async () => {
      try {
        const [savedToken, savedUser, savedCart, savedFavs] = await Promise.all([
          AsyncStorage.getItem(TOKEN_KEY),
          AsyncStorage.getItem(USER_KEY),
          AsyncStorage.getItem(CART_KEY),
          AsyncStorage.getItem(FAV_KEY),
        ]);

        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));
        }
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        if (savedFavs) {
          const parsedFavs = JSON.parse(savedFavs);
          if (Array.isArray(parsedFavs)) setFavorites(parsedFavs);
        }
      } catch {
        // Gracefully ignore storage read errors
      } finally {
        setAuthReady(true);
      }
    };
    hydrate();
  }, []);

  const persistCart = useCallback(async (nextCart) => {
    setCart(nextCart);
    try {
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    } catch {
      // Ignore write error
    }
  }, []);

  const persistFavorites = useCallback(async (nextFavs) => {
    setFavorites(nextFavs);
    try {
      await AsyncStorage.setItem(FAV_KEY, JSON.stringify(nextFavs));
    } catch {
      // Ignore write error
    }
  }, []);

  // Auth Actions
  const saveSession = async (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    await AsyncStorage.setItem(TOKEN_KEY, nextToken);
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  };

  const login = async (email, password) => {
    const response = await apiClient.post('/auth/login', { email, password });
    const { token: jwt, user: account } = response.data;
    await saveSession(jwt, account);
    return account;
  };

  const register = async (name, email, password) => {
    const response = await apiClient.post('/auth/register', {
      name,
      email,
      password,
    });
    const { token: jwt, user: account } = response.data;
    await saveSession(jwt, account);
    return account;
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  };

  // Cart Actions
  const addToCart = (product) => {
    const existing = cart.find((item) => item._id === product._id);
    if (existing) {
      const next = cart.map((item) =>
        item._id === product._id
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock || 99) }
          : item
      );
      persistCart(next);
    } else {
      persistCart([
        ...cart,
        {
          _id: product._id,
          name: product.name,
          category: product.category,
          price: product.price,
          purity: product.purity,
          imageUrl: product.imageUrl,
          stock: product.stock || 10,
          quantity: 1,
        },
      ]);
    }
  };

  const updateCartQty = (id, delta) => {
    const next = cart
      .map((item) => {
        if (item._id !== id) return item;
        const nextQty = item.quantity + delta;
        if (nextQty <= 0) return null;
        return { ...item, quantity: Math.min(nextQty, item.stock || 99) };
      })
      .filter(Boolean);
    persistCart(next);
  };

  const removeFromCart = (id) => {
    persistCart(cart.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    persistCart([]);
  };

  // Favorites Actions
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      persistFavorites(favorites.filter((item) => item !== id));
    } else {
      persistFavorites([...favorites, id]);
    }
  };

  const notifyCatalogChanged = () => {
    setCatalogVersion((v) => v + 1);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        user,
        token,
        authReady,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        favorites,
        toggleFavorite,
        catalogVersion,
        notifyCatalogChanged,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};
