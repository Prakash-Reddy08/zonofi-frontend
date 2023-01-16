import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import {
  // FacetDaum,
  Products,
  ProductVariant,
} from './ProductsModel';

const PRODUCT_STATE_KEY = 'productReports';

export interface ProductState {
  product: ProductVariant[];
  productLoadingState: boolean;
  // facetData: FacetDaum[];
}

const initialState: ProductState = {
  product: null,
  productLoadingState: false,
  // facetData: null,
};

const productsSlice = createSlice({
  name: PRODUCT_STATE_KEY,
  initialState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariant[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
    // addFacetData(state, action: PayloadAction<FacetDaum[]>) {
    //   state.facetData = action.payload;
    // },
  },
});

export const {
  addProducts,
  // addFacetData
} = productsSlice.actions;

export const getProductsState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState;
  }
);

// export const getFacetState = createSelector(
//   (state: RootState) => state.productData.products,
//   (productState: ProductState) => {
//     return productState.facetData;
//   }
// );

export default productsSlice.reducer;
