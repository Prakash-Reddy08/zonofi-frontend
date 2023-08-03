import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ColumnKey, ColumnConfig, TableKey } from '@zonofi/shared';
import {
  trackPOConfig,
  principalSchemeConfig,
  cfaSchemeConfig,
  customerSchemeConfig,
  customerConfig,
  orderDetailsConfig,
  cfaCustomerConfig,
  cfaSelectCustomerConfig,
  cartConfig,
  cfaOrderConfig,
  trackPODetailsConfig,
  customerOrderConfig,
  principalOrderConfig,
  customerProductConfig,
  principalProductConfig,
  cfaProductConfig,
  returnsConfig,
  returnDetailsConfig,
  bankAccountConfig,
  upiIdConfig,
  customerManualReturnConfig,
  customerSubmitReturnConfig,
  returnDetailsEditConfig,
} from './configs';

export const TABLE_CONFIG_FEATURE_KEY = 'tableConfig';

interface TableConfig {
  config: Record<TableKey, Record<any, ColumnConfig>> | undefined;
}

export const initialTableConfigState: TableConfig = {
  config: {
    trackPO: trackPOConfig,
    principalOrders: principalOrderConfig,
    customerOrders: customerOrderConfig,
    cfaOrders: cfaOrderConfig,
    principalSchemes: principalSchemeConfig,
    cfaSchemes: cfaSchemeConfig,
    customerSchemes: customerSchemeConfig,
    customers: customerConfig,
    orderDetails: orderDetailsConfig,
    cfaCustomers: cfaCustomerConfig,
    cfaSelectCustomer: cfaSelectCustomerConfig,
    cart: cartConfig,
    trackPODetails: trackPODetailsConfig,
    customerProducts: customerProductConfig,
    cfaProducts: cfaProductConfig,
    principalProducts: principalProductConfig,
    returns: returnsConfig,
    returnDetails: returnDetailsConfig,
    customerReturns: returnsConfig,
    customerManualReturn: customerManualReturnConfig,
    bankAccounts: bankAccountConfig,
    upiIds: upiIdConfig,
    customerSubmitReturn: customerSubmitReturnConfig,
    returnDetailsEdit: returnDetailsEditConfig,
  },
};

export const tableConfigSlice = createSlice({
  name: TABLE_CONFIG_FEATURE_KEY,
  initialState: initialTableConfigState,
  reducers: {
    updateColumnToggleState: (
      state,
      action: PayloadAction<{
        key: TableKey;
        toggleColumn: ColumnKey;
      }>
    ) => {
      const { key, toggleColumn } = action.payload;
      if (state.config) {
        state.config = {
          ...state.config,
          [key]: {
            ...state.config[key],
            [toggleColumn]: {
              ...state.config[key][toggleColumn],
              isVisible: !state.config[key][toggleColumn]?.isVisible,
            },
          },
        };
      }
    },

    resetTableConfig: (state) => {
      Object.assign(state, initialTableConfigState);
    },
  },
});

export const { updateColumnToggleState, resetTableConfig } =
  tableConfigSlice.actions;

export const getTableConfigState = (rootState: RootState): TableConfig =>
  rootState[TABLE_CONFIG_FEATURE_KEY];

export const getConfigByTableKey = (tableKey: TableKey) =>
  createSelector(getTableConfigState, (tableConfigState) =>
    tableConfigState.config ? tableConfigState.config[tableKey] : undefined
  );
