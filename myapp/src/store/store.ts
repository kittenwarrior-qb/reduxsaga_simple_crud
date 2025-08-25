// import { configureStore } from '@reduxjs/toolkit'
// import counterReducer from './slices/counterSlice'
// import productReducer from './slices/productSlice'


// export const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//     products: productReducer
//   },
// })

// export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch

import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'

import counterReducer from './slices/counterSlice'
import productReducer from './slices/productSliceForSaga'

import productSaga from './sagas/productSaga'

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    products: productReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(productSaga)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
