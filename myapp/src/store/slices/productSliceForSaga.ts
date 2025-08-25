import { createSlice, createEntityAdapter } from "@reduxjs/toolkit";

export interface Product {
  id: number;
  name: string;
  price: number;
}

const productsAdapter = createEntityAdapter<Product>({
  sortComparer: (a, b) => a.name.localeCompare(b.name),
});

const initialState = productsAdapter.getInitialState({
  loading: false,
  error: null as string | null,
  successMsg: null as string | null,
});

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    fetchProducts: (state) => {
      state.loading = true;
    },
    addProduct: (state, _action) => {
      state.loading = true;
    },
    updateProduct: (state, _action) => {
      state.loading = true;
    },
    deleteProduct: (state, _action) => {
      state.loading = true;
    },

    fetchProductsSuccess: (state, action) => {
      state.loading = false;
      productsAdapter.setAll(state, action.payload);
    },
    addProductSuccess: (state, action) => {
      state.loading = false;
      productsAdapter.addOne(state, action.payload);
      state.successMsg = "Thêm sản phẩm thành công!";

    },
    updateProductSuccess: (state, action) => {
      state.loading = false;
      productsAdapter.upsertOne(state, action.payload);
      state.successMsg = "Sửa sản phẩm thành công!";

    },
    deleteProductSuccess: (state, action) => {
      state.loading = false;
      productsAdapter.removeOne(state, action.payload);
    },

    fetchProductsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addProductFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateProductFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    deleteProductFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  fetchProductsSuccess,
  fetchProductsFailure,
  addProductSuccess,
  addProductFailure,
  updateProductSuccess,
  updateProductFailure,
  deleteProductSuccess,
  deleteProductFailure,
} = productSlice.actions;

export const productSelectors = productsAdapter.getSelectors(
  (state: any) => state.products
);

export default productSlice.reducer;
