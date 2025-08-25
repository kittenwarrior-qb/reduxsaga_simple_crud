import { call, delay, put, takeEvery } from "redux-saga/effects";
import {
  fetchProductsSuccess,
  fetchProductsFailure,
  addProductSuccess,
  addProductFailure,
  updateProductSuccess,
  updateProductFailure,
  deleteProductSuccess,
  deleteProductFailure,
} from "../slices/productSliceForSaga";
import { type PayloadAction } from "@reduxjs/toolkit";
import { type Product } from "../slices/productSliceForSaga";

const API_URL = "http://localhost:5000/products";

function* fetchProductsSaga() {
  try {
    const res: Response = yield call(fetch, API_URL);
    const data: Product[] = yield call([res, "json"]);
    yield put(fetchProductsSuccess(data));
  } catch (e: any) {
    yield put(fetchProductsFailure(e.message));
  }
}

function* addProductSaga(action: PayloadAction<Omit<Product, "id">>) {
  try {
    yield delay(1000);
    const res: Response = yield call(fetch, API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(action.payload),
    });
    const data: Product = yield call([res, "json"]);
    yield put(addProductSuccess(data));
  } catch (e: any) {
    yield put(addProductFailure(e.message));
  }
}

function* updateProductSaga(action: PayloadAction<Product>) {
  try {
    const res: Response = yield call(fetch, `${API_URL}/${action.payload.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(action.payload),
    });
    const data: Product = yield call([res, "json"]);
    yield put(updateProductSuccess(data));
  } catch (e: any) {
    yield put(updateProductFailure(e.message));
  }
}

function* deleteProductSaga(action: PayloadAction<number>) {
  try {
    yield call(fetch, `${API_URL}/${action.payload}`, { method: "DELETE" });
    yield put(deleteProductSuccess(action.payload));
  } catch (e: any) {
    yield put(deleteProductFailure(e.message));
  }
}

export default function* productSaga() {
  yield takeEvery("products/fetchProducts", fetchProductsSaga);
  yield takeEvery("products/addProduct", addProductSaga);
  yield takeEvery("products/updateProduct", updateProductSaga);
  yield takeEvery("products/deleteProduct", deleteProductSaga);
}
