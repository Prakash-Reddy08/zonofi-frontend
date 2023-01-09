import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import { Products, ProductVariantsDaum } from './ProductsModel';

const PRODUCT_STATE_KEY = 'productReports';

export interface ProductState {
  product: ProductVariantsDaum[];
  productLoadingState: boolean;
}

const initialState: ProductState = {
  product: null,
  productLoadingState: false,
};

const productsSlice = createSlice({
  name: PRODUCT_STATE_KEY,
  initialState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariantsDaum[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
  },
});

export const { addProducts } = productsSlice.actions;

export const getProductsState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState;
  }
);

export default productsSlice.reducer;
