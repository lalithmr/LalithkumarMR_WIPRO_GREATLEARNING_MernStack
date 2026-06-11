import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock API call
const fetchProductsFromAPI = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Laptop', price: 80000, stock: 10 },
        { id: 2, name: 'Smartphone', price: 45000, stock: 25 },
        { id: 3, name: 'Headphones', price: 15000, stock: 50 }
      ]);
    }, 1000);
  });
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetchProductsFromAPI();
    return response;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null
  },
  reducers: {
    updateProduct: (state, action) => {
      const { id, updates } = action.payload;
      const existingProduct = state.items.find(p => p.id === id);
      if (existingProduct) {
        Object.assign(existingProduct, updates);
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export const { updateProduct } = productsSlice.actions;

export default productsSlice.reducer;
