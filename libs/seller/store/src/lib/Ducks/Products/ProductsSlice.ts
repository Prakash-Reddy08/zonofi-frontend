import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import { Facet, FacetData, ProductVariant, Value } from './ProductsModel';

const PRODUCT_STATE_KEY = 'productReports';

export interface ProductState {
  product: ProductVariant[];
  productLoadingState: boolean;
  facetData: Facet[];
  edit: boolean;
  facetValue: Value[];
  productFilter: FacetData[];
}

const initialState: ProductState = {
  product: null,
  productLoadingState: false,
  facetData: null,
  edit: false,
  facetValue: null,
  // productFilter: {
  //   facetId: 0,
  //   facetValueId:[],
  // },
  productFilter: null,
};

const productsSlice = createSlice({
  name: PRODUCT_STATE_KEY,
  initialState,
  reducers: {
    addProducts(state, action: PayloadAction<ProductVariant[]>) {
      state.product = action.payload;
      state.productLoadingState = true;
    },
    addFacetData(state, action: PayloadAction<Facet[]>) {
      state.facetData = action.payload;
    },
    editProductDetailsData(state, action: PayloadAction<boolean>) {
      state.edit = action.payload;
    },
    addFacetValueData(state, action: PayloadAction<Value[]>) {
      state.facetValue = action.payload;
    },
    getFacetFilter(state, action: PayloadAction<FacetData[]>) {
      state.productFilter = action.payload;
    },
  },
});

export const {
  addProducts,
  addFacetData,
  editProductDetailsData,
  addFacetValueData,
  getFacetFilter,
} = productsSlice.actions;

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

export const getFacetValueState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState.facetValue;
  }
);

export const getFacetFilterState = createSelector(
  (state: RootState) => state.productData.products,
  (productState: ProductState) => {
    return productState.productFilter;
  }
);

export default productsSlice.reducer;
