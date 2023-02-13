import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { Facets, ProductVariants, Value } from './model';

export const PRODUCTS_FEATURE_KEY = 'productsData';

export interface ProductsState {
  product: ProductVariants[];
  productLoadingState: boolean;
  facetData: Facets[];
  edit: boolean;
  facetValue: Value[];
  createProduct: boolean;
}

export const initialProductsState: ProductsState = {
  product: [],
  productLoadingState: false,
  facetData: [],
  edit: false,
  facetValue: [],
  createProduct: false,
};

export const productsSlice = createSlice({
  name: PRODUCTS_FEATURE_KEY,
  initialState: initialProductsState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariants[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
    addFacetData(state, action: PayloadAction<Facets[]>) {
      state.facetData = action.payload;
    },
    updateCreateProduct(state, action: PayloadAction<boolean>) {
      state.createProduct = action.payload;
    },
  },
});

export const productsReducer = productsSlice.reducer;

export const { addProducts, addFacetData, updateCreateProduct } =
  productsSlice.actions;

export const getProductsSliceState = (rootState: RootState): ProductsState =>
  rootState[PRODUCTS_FEATURE_KEY];

export const getProductsData = createSelector(
  getProductsSliceState,
  (state) => state.product
);

export const getFacetsData = createSelector(
  getProductsSliceState,
  (state) => state.facetData
);

export const getCreateProduct = createSelector(
  getProductsSliceState,
  (state) => state.createProduct
);
