import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { CriteriaEnum, GetPriceListItemsRsponse, PriceCondition, PriceListItem } from './model';

export const PRICE_LIST_KEY = 'priceListData';

export interface PriceListForm {
  name: string;
  code: string;
  type: string;
  criteria: CriteriaEnum;
  startDate: string;
  endDate: string;
  codeErr?: boolean;
}

interface ModifiedList {
  sNo: number;
  skuCode: string;
  productTitle: string;
  status: string;
  categories: string;
  id: number;
  sellingPrice: string;
  isModified: boolean;
  marginPrice: string;
  pts?: string;
  ptr?: string;
}

export interface PriceListCfaCustomerId {
  cfaIds: string[];
  customerIds: string[];
  cfaName: string[];
  customerName: string[];
}

export interface PriceListState {
  formData: PriceListForm;
  cfaCustomerId: PriceListCfaCustomerId;
  modifiedList: ModifiedList[];
  priceListItems: PriceListItem[];
  priceConditions: PriceCondition[];
  editPriceListDetails: GetPriceListItemsRsponse;
}

export const initialPriceListState: PriceListState = {
  formData: {
    name: '',
    code: '',
    type: '',
    startDate: '',
    endDate: '',
    criteria: CriteriaEnum.CFA,
    codeErr: false,
  },
  priceListItems: [],
  priceConditions: [],
  cfaCustomerId: {
    cfaIds: [],
    customerIds: [],
    cfaName: [],
    customerName: []
  },
  modifiedList: [],
  editPriceListDetails:{
    priceList: {
      code: '',
      name: '',
      createdOn: '',
      type: '',
      criteria: '',
      status: '',
      priceListId: 0,
      noOfProducts: 0,
      cfas: [],
      customers: []
    },
    getPriceListProducts: []
  }
};

export const priceListSlice = createSlice({
  name: PRICE_LIST_KEY,
  initialState: initialPriceListState,
  reducers: {
    updatePriceListFormData(state, action: PayloadAction<PriceListForm>) {
      state.formData.name = action.payload.name;
      state.formData.code = action.payload.code;
      state.formData.type = action.payload.type;
      state.formData.startDate = action.payload.startDate;
      state.formData.endDate = action.payload.endDate;
      state.formData.criteria = action.payload.criteria;
      state.formData.codeErr = action.payload.codeErr;
    },
    addPriceListItems(state, action: PayloadAction<PriceListItem[]>) {
      state.priceListItems = action.payload;
    },
    addModifiedList(state, action: PayloadAction<[]>) {
      state.modifiedList = action.payload;
    },
    updatePriceListConditions(state, action: PayloadAction<PriceCondition[]>) {
      state.priceConditions = action.payload;
    },
    addCfaCustomerId(state, action: PayloadAction<PriceListCfaCustomerId>) {
      state.cfaCustomerId.cfaIds = action.payload.cfaIds;
      state.cfaCustomerId.customerIds = action.payload.customerIds;
      state.cfaCustomerId.cfaName = action.payload.cfaName;
      state.cfaCustomerId.customerName = action.payload.customerName;
    },
    addEditPriceListDetails(state,action:PayloadAction<GetPriceListItemsRsponse>) {
      state.editPriceListDetails.priceList = action.payload.priceList
      state.editPriceListDetails.getPriceListProducts = action.payload.getPriceListProducts
    }
  },
});

export const getPriceListState = (rootState: RootState): PriceListState =>
  rootState[PRICE_LIST_KEY];

export const {
  updatePriceListFormData,
  updatePriceListConditions,
  addPriceListItems,
  addCfaCustomerId,
  addModifiedList,
  addEditPriceListDetails,
} = priceListSlice.actions;

export const getCfaCustomerIds = createSelector(
  getPriceListState,
  (state) => state?.cfaCustomerId
);

export const getPriceListFormData = createSelector(
  getPriceListState,
  (state) => state?.formData
);

export const getModifiedList = createSelector(
  getPriceListState,
  (state) => state.modifiedList
);

export const getEditPriceListDetails = createSelector(
  getPriceListState,
  (state) => state.editPriceListDetails
)
