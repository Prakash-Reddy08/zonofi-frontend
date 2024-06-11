import { createSlice, createSelector, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { CriteriaEnum, PriceCondition, PriceListItem } from './model';

export const PRICE_LIST_KEY = 'priceListData';

export interface PriceListForm {
  name: string;
  code: string;
  type: string;
  criteria: CriteriaEnum;
  startDate: string;
  endDate: string;
}

export interface PriceListCfaCustomerId {
  cfaIds: string[];
  customerIds: string[];
}

export interface PriceListState {
  formData: PriceListForm;
  cfaCustomerId: PriceListCfaCustomerId;
  priceListItems: PriceListItem[];
  priceConditions: PriceCondition[];
}

export const initialPriceListState: PriceListState = {
  formData: {
    name: '',
    code: '',
    type: '',
    startDate: '',
    endDate: '',
    criteria: CriteriaEnum.CFA,
  },
  priceListItems: [],
  priceConditions: [],
  cfaCustomerId: {
    cfaIds: [],
    customerIds: [],
  },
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
    },
    addPriceListItems(state, action: PayloadAction<PriceListItem[]>) {
      state.priceListItems = action.payload;
    },
    updatePriceListConditions(state, action: PayloadAction<PriceCondition[]>) {
      state.priceConditions = action.payload;
    },
    addCfaCustomerId(state, action: PayloadAction<PriceListCfaCustomerId>) {
      state.cfaCustomerId.cfaIds = action.payload.cfaIds;
      state.cfaCustomerId.customerIds = action.payload.customerIds;
    },
  },
});

export const getPriceListState = (rootState: RootState): PriceListState =>
  rootState[PRICE_LIST_KEY];

export const {
  updatePriceListFormData,
  updatePriceListConditions,
  addPriceListItems,
  addCfaCustomerId,
} = priceListSlice.actions;

export const getCfaCustomerIds = createSelector(
  getPriceListState,
  (state) => state?.cfaCustomerId
);

export const getPriceListFormData = createSelector(
  getPriceListState,
  (state) => state?.formData
);
