import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { ColumnKey, ColumnConfig, TableKey } from '@zonofi/shared';
import {
  trackPOConfig,
  InvoicesConfig,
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
  recommendedProductsConfig,
  batchNumberLookupConfig,
  customerReturnsConfig,
  bankAccountConfig,
  upiIdConfig,
  customerManualReturnConfig,
  customerDraftReturnConfig,
  cfaDraftReturnConfig,
  cfaManualReturnConfig,
  cfaReturnDetailsConfig,
  customerReturnDetailsConfig,
  customerReturnNoteGeneratedConfig,
  cfaReturnDetailsNoteGeneratedConfig,
  principalReturnDetailsNoteGenerateConfig,
  CustomerReturnABCConfig,
  CfaReturnDetailsABCConfig,
  principalReturnDetailsABCConfig,
  cfaReturnsConfig,
  principalReturnsConfig,
  principalReturnDetailsConfig,
  cfaTeamInvitesConfig,
  customerTeamInvitesConfig,
  principalTeamInvitesConfig,
  ledgerConfig,
  returnsDraftConfig,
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
    recommendedProducts: recommendedProductsConfig,
    batchNumberLookupConfig: batchNumberLookupConfig,
    bankAccounts: bankAccountConfig,
    upiIds: upiIdConfig,
    customerReturns: customerReturnsConfig,
    cfaReturns: cfaReturnsConfig,
    principalReturns: principalReturnsConfig,
    cfaReturnDetails: cfaReturnDetailsConfig,
    principalReturnDetails: principalReturnDetailsConfig,
    cfaDraftReturn: cfaDraftReturnConfig,
    cfaManualReturn: cfaManualReturnConfig,
    customerReturnDetails: customerReturnDetailsConfig,
    customerDraftReturn: customerDraftReturnConfig,
    customerManualReturn: customerManualReturnConfig,
    customerTeamInvites: customerTeamInvitesConfig,
    cfaTeamInvites: cfaTeamInvitesConfig,
    principalTeamInvites: principalTeamInvitesConfig,
    ledger: ledgerConfig,
    returnsDraft: returnsDraftConfig,
    invoices: InvoicesConfig,
    customerReturnCREDIT_NOTE_GENERATED: customerReturnNoteGeneratedConfig,
    cfaReturnCREDIT_NOTE_GENERATED: cfaReturnDetailsNoteGeneratedConfig,
    principalReturnCREDIT_NOTE_GENERATED: principalReturnDetailsNoteGenerateConfig,
    customerReturnACKNOWLEDGED_BY_COMPANY: CustomerReturnABCConfig,
    cfaReturnACKNOWLEDGED_BY_COMPANY: CfaReturnDetailsABCConfig,
    principalReturnACKNOWLEDGED_BY_COMPANY: principalReturnDetailsABCConfig,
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
