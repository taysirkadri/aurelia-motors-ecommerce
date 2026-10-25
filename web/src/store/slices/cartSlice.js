import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'orea_maison_cart_v1';

const loadCartFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveCartToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors gracefully
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCartFromStorage(),
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find((item) => item._id === product._id);

      if (existing) {
        const maxStock = product.stock || 99;
        if (existing.quantity < maxStock) {
          existing.quantity += 1;
        }
      } else {
        state.items.push({
          _id: product._id,
          name: product.name,
          category: product.category,
          price: product.price,
          purity: product.purity,
          material: product.material,
          imageUrl: product.imageUrl,
          stock: product.stock || 10,
          quantity: 1,
        });
      }

      saveCartToStorage(state.items);
    },
    removeFromCart(state, action) {
      const id = action.payload;
      state.items = state.items.filter((item) => item._id !== id);
      saveCartToStorage(state.items);
    },
    incrementQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find((entry) => entry._id === id);
      if (item && item.quantity < (item.stock || 99)) {
        item.quantity += 1;
        saveCartToStorage(state.items);
      }
    },
    decrementQuantity(state, action) {
      const id = action.payload;
      const item = state.items.find((entry) => entry._id === id);
      if (!item) return;

      if (item.quantity <= 1) {
        state.items = state.items.filter((entry) => entry._id !== id);
      } else {
        item.quantity -= 1;
      }
      saveCartToStorage(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export default cartSlice.reducer;
