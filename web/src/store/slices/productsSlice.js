import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axiosClient from '../../api/axiosClient';
import { INITIAL_PRODUCTS } from '../../data/initialProducts';

/**
 * GET /api/products — supports optional category, search, and sort query params.
 */
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { category, search, sort } = params;
      const query = {};
      if (category && category !== 'All') query.category = category;
      if (search && search.trim()) query.search = search.trim();
      if (sort && sort !== 'featured') query.sort = sort;

      const response = await axiosClient.get('/products', { params: query });
      return response.data?.data ?? [];
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * GET /api/products/:id — loads a single piece directly from MongoDB.
 */
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosClient.get(`/products/${id}`);
      return response.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * POST /api/products — protected (Bearer JWT).
 */
export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await axiosClient.post('/products', productData);
      return response.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * PUT /api/products/:id — protected (Bearer JWT).
 */
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const response = await axiosClient.put(`/products/${id}`, updates);
      return response.data?.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

/**
 * DELETE /api/products/:id — protected (Bearer JWT).
 */
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      await axiosClient.delete(`/products/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const initialState = {
  items: INITIAL_PRODUCTS,
  selectedProduct: null,
  selectedCategory: 'All',
  searchQuery: '',
  sortBy: 'featured',
  loading: false,
  mutationLoading: false,
  error: null,
  isOffline: false,
  hasLoadedFromApi: false,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters(state) {
      state.selectedCategory = 'All';
      state.searchQuery = '';
      state.sortBy = 'featured';
    },
    clearProductError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.isOffline = false;
        state.hasLoadedFromApi = true;
        state.error = null;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.isOffline = Boolean(action.payload?.isNetworkError);
        state.error =
          action.payload?.message || 'Could not load products from server.';
      })
      // fetchProductById
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
      })
      // createProduct
      .addCase(createProduct.pending, (state) => {
        state.mutationLoading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.mutationLoading = false;
        if (action.payload) {
          state.items.unshift(action.payload);
        }
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error =
          action.payload?.message || 'Failed to publish piece to the vault.';
      })
      // updateProduct
      .addCase(updateProduct.pending, (state) => {
        state.mutationLoading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.mutationLoading = false;
        const updated = action.payload;
        if (!updated) return;
        const idx = state.items.findIndex((p) => p._id === updated._id);
        if (idx >= 0) {
          state.items[idx] = updated;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error =
          action.payload?.message || 'Failed to update piece in the vault.';
      })
      // deleteProduct
      .addCase(deleteProduct.pending, (state) => {
        state.mutationLoading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.mutationLoading = false;
        state.items = state.items.filter((p) => p._id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.mutationLoading = false;
        state.error =
          action.payload?.message || 'Failed to remove piece from the vault.';
      });
  },
});

export const {
  setCategory,
  setSearchQuery,
  setSortBy,
  resetFilters,
  clearProductError,
} = productsSlice.actions;

export const selectFilteredProducts = (state) => {
  const { items, selectedCategory, searchQuery, sortBy } = state.products;
  const query = searchQuery.trim().toLowerCase();

  const list = items.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    if (!matchesCategory) return false;
    if (!query) return true;

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.material.toLowerCase().includes(query) ||
      product.purity.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );
  });

  switch (sortBy) {
    case 'price_asc':
      return [...list].sort((a, b) => a.price - b.price);
    case 'price_desc':
      return [...list].sort((a, b) => b.price - a.price);
    case 'name_asc':
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    case 'featured':
    default:
      return [...list].sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      );
  }
};

export default productsSlice.reducer;
