import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import {
  Facets,
  ProductVariants,
  Value,
  ModifiedProducts,
  CategoryObj,
} from './model';
import { Division, divisionApi, DivisionResponse } from '../division';

export const PRODUCTS_FEATURE_KEY = 'productsData';

export interface ProductsState {
  product: ProductVariants[];
  productLoadingState: boolean;
  facetData: Facets[];
  edit: boolean;
  facetValue: Value[];
  createProduct: boolean;
  modifiedProductsList: ModifiedProducts[];
  divisionsList: Division[];
  categoriesList: CategoryObj[];
  selectedCategory: CategoryObj | null;
  subCategoriesList: CategoryObj[];
  defaultCategory: CategoryObj | null;
}

export const initialProductsState: ProductsState = {
  product: [],
  productLoadingState: false,
  facetData: [],
  edit: false,
  facetValue: [],
  createProduct: false,
  modifiedProductsList: [],
  divisionsList: [],
  categoriesList: [],
  subCategoriesList: [],
  selectedCategory: {
    id: 0,
    categoryName: 'All',
    categoryCode: '',
    childrenData: [],
    parentData: null,
  },
  defaultCategory: {
    id: 0,
    categoryName: 'All',
    categoryCode: '',
    childrenData: [],
    parentData: null,
  },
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
    updateModifiedProductsList(
      state,
      action: PayloadAction<ModifiedProducts[]>
    ) {
      state.modifiedProductsList = action.payload;
    },
    updateCategoriesChipList(state, action: PayloadAction<CategoryObj[]>) {
      state.categoriesList = action.payload;
    },
    updateSelectedChipCategory(state, action: PayloadAction<CategoryObj>) {
      state.selectedCategory = action.payload;
    },
    updateSubCategoriesChipList(state, action: PayloadAction<CategoryObj[]>) {
      state.subCategoriesList = action.payload;
    },
    addDivisions(state, action: PayloadAction<DivisionResponse>) {
      state.divisionsList = action.payload.divisions;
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
  addFacetData,
  updateCreateProduct,
  updateCategoriesChipList,
  updateSelectedChipCategory,
  updateModifiedProductsList,
  updateSubCategoriesChipList,
} = productsSlice.actions;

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

export const getCategoriesList = createSelector(
  getProductsSliceState,
  (state) => state.categoriesList
);

export const getSelectedChipCategory = createSelector(
  getProductsSliceState,
  (state) => state.selectedCategory
);

export const getSubCategoryChipList = createSelector(
  getProductsSliceState,
  (state) => state.subCategoriesList
);

export const getDefaultCategory = createSelector(
  getProductsSliceState,
  (state) => state.defaultCategory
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
