import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ProductVariants, ModifiedProducts } from './model';
import { Division, divisionApi, DivisionResponse } from '../division';

export const PRODUCTS_FEATURE_KEY = 'productsData';

export interface ProductsState {
  product: ProductVariants[];
  productLoadingState: boolean;
  edit: boolean;
  createProduct: boolean;
  modifiedProductsList: ModifiedProducts[];
  divisionsList: Division[];
  showStockTootTip: boolean;
  stockListWithQuantity: {
    productVariantId: number;
    quantity: string;
  }[];
}

export const initialProductsState: ProductsState = {
  product: [],
  productLoadingState: false,
  edit: false,
  createProduct: false,
  modifiedProductsList: [],
  divisionsList: [],
  showStockTootTip: true,
  stockListWithQuantity: [],
};

export const productsSlice = createSlice({
  name: PRODUCTS_FEATURE_KEY,
  initialState: initialProductsState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariants[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
    updateCreateProduct(state, action: PayloadAction<boolean>) {
      state.createProduct = action.payload;
    },
    updateModifiedProductsList(
      state,
      action: PayloadAction<ModifiedProducts[]>
    ) {
      state.modifiedProductsList = action.payload;
    },
    addDivisions(state, action: PayloadAction<DivisionResponse>) {
      state.divisionsList = action.payload.divisions;
    },
    updateShowStockToolTip(state, action: PayloadAction<boolean>) {
      state.showStockTootTip = action.payload;
    },
    updateStockWithQuantity: (
      state,
      action: PayloadAction<{
        productVariantId: number;
        quantity: string;
      }>
    ) => {
      const { productVariantId, quantity } = action.payload;

      if (quantity.trim() === '') {
        state.stockListWithQuantity = state.stockListWithQuantity.filter(
          (item) => item.productVariantId !== productVariantId
        );
      } else {
        const existingProduct = state.stockListWithQuantity.find(
          (item) => item.productVariantId === productVariantId
        );

        if (existingProduct) {
          existingProduct.quantity = quantity;
        } else {
          state.stockListWithQuantity.push({ productVariantId, quantity });
        }
      }
    },
    clearStockWithQuantity: (state) => {
      state.stockListWithQuantity = [];
    },
  },
  extraReducers(builder) {
    builder.addMatcher(
      divisionApi.endpoints.getDivisions.matchFulfilled,
      (state, action) => {
        productsSlice.caseReducers.addDivisions(state, action);
      }
    );
  },
});

export const productsReducer = productsSlice.reducer;

export const {
  addProducts,
  updateCreateProduct,
  updateModifiedProductsList,
  updateShowStockToolTip,
  updateStockWithQuantity,
  clearStockWithQuantity
} = productsSlice.actions;

export const getProductsSliceState = (rootState: RootState): ProductsState =>
  rootState[PRODUCTS_FEATURE_KEY];

export const getProductsData = createSelector(
  getProductsSliceState,
  (state) => state.product
);

export const getCreateProduct = createSelector(
  getProductsSliceState,
  (state) => state.createProduct
);

export const getModifiedProductsList = createSelector(
  getProductsSliceState,
  (state) => state.modifiedProductsList
);

export const getDivisionsList = createSelector(
  getProductsSliceState,
  (state) => state.divisionsList
);

export const getShowStockToolTip = createSelector(
  getProductsSliceState,
  (state) => state.showStockTootTip
);

export const getStockListWithQuantity = createSelector(
  getProductsSliceState,
  (state) => state.stockListWithQuantity
);
