import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";
import type { RootState } from "../store";

export interface Product {
  id: number;
  name: string;
  price: number;
}

const API_URL = "http://localhost:5000/products";

const productsAdapter = createEntityAdapter<Product>({
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState = productsAdapter.getInitialState({
  loading: false,
  error: null as string | null,
});

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await fetch(API_URL);
  return (await res.json()) as Product[];
});

export const addProduct = createAsyncThunk(
  "products/add",
  async (product: Omit<Product, "id">) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return (await res.json()) as Product;
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (product: Product) => {
    const res = await fetch(`${API_URL}/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
    return (await res.json()) as Product;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    return id;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        productsAdapter.setAll(state, action.payload);
      })
      .addCase(addProduct.fulfilled, productsAdapter.addOne)
      .addCase(updateProduct.fulfilled, productsAdapter.upsertOne)
      .addCase(deleteProduct.fulfilled, productsAdapter.removeOne);
  },
});

export const productsSelectors = productsAdapter.getSelectors<RootState>(
  (state) => state.products
);

export default productsSlice.reducer;
