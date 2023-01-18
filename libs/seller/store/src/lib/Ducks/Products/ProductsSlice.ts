import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import {
  Facet2,
  // FacetDaum,
  Products,
  ProductVariant,
} from './ProductsModel';

const PRODUCT_STATE_KEY = 'productReports';

export interface ProductState {
  product: ProductVariant[];
  productLoadingState: boolean;
  facetData: Facet2[];
  edit: boolean;
}

const initialState: ProductState = {
  product: null,
  productLoadingState: false,
  facetData: null,
  edit: false,
};

const productsSlice = createSlice({
  name: PRODUCT_STATE_KEY,
  initialState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariant[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
    addFacetData(state, action: PayloadAction<Facet2[]>) {
      state.facetData = action.payload;
    },
    editProductDetailsData(state, action: PayloadAction<boolean>) {
      state.edit = action.payload;
    },
  },
});

export const { addProducts, addFacetData, editProductDetailsData } =
  productsSlice.actions;

export const getProductsState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState;
  }
);

export const getFacetState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState.facetData;
  }
);

export const getEditState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState.edit;
  }
);
export default productsSlice.reducer;
