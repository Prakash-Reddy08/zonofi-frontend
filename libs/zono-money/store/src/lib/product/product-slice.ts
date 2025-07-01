import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductRootState } from './product-model';

export const PRODUCT_FEATURE_KEY = 'productData';

export interface ProductState {
  customerName: string;
  orderRefCode: string;
  customerId: string;
  productVariantId: number;
}

export const initialProductState: ProductState = {
  customerName: '',
  orderRefCode: '',
  customerId: '',
  productVariantId: 0,
};

export const productSlice = createSlice({
  name: PRODUCT_FEATURE_KEY,
  initialState: initialProductState,
  reducers: {
    updateOrderDetails: (
      state,
      action: PayloadAction<{
        customerName: string;
        orderRefCode: string;
        customerId: string;
        productVariantId: number;
      }>
    ) => {
      state.customerName = action.payload.customerName;
      state.orderRefCode = action.payload.orderRefCode;
      state.customerId = action.payload.customerId;
      state.productVariantId = action.payload.productVariantId;
    },
  },
});

export const productReducer = productSlice.reducer;

export const { updateOrderDetails } = productSlice.actions;

export const getproductsSliceState = (
  rootState: ProductRootState
): ProductState => rootState[PRODUCT_FEATURE_KEY];

export const getOrderDetails = createSelector(
  getproductsSliceState,
  (state) => ({
    customerName: state.customerName,
    orderRefCode: state.orderRefCode,
    customerId: state.customerId,
    productVariantId: state.productVariantId,
  })
);
