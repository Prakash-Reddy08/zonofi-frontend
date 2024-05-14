import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import {
  cfaTrackPOConfig,
  customerTrackPOConfig,
  principalInvoiceConfig,
  cfaInvoiceConfig,
  customerInvoiceConfig,
  invoiceDetailsConfig,
  principalSchemeConfig,
  cfaSchemeConfig,
  customerSchemeConfig,
  customerConfig,
  orderDetailsUploadConfig,
  cfaOrderDetailsUploadConfig,
  cfaOrderDetailsDefaultConfig,
  customerOrderDetailsDefaultConfig,
  principalOrderDetailsDefaultConfig,
  cfaCustomerConfig,
  cfaSelectCustomerConfig,
  cartConfig,
  cfaOrderConfig,
  cfaTrackPODetailsEditConfig,
  customerTrackPODetailsConfig,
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
  cfaReturnsConfig,
  principalReturnsConfig,
  principalReturnDetailsConfig,
  cfaTeamInvitesConfig,
  customerTeamInvitesConfig,
  principalTeamInvitesConfig,
  ledgerConfig,
  returnsDraftConfig,
  divisionConfig,
  supportCustomers,
  productMappingConfig,
  productsCfaConfig,
  schemesCfaConfig,
  supportUserConfig,
  assignedCustomersConfig,
  supportUserManageAccessConfig,
  commsCustomerConfig,
  commsTeamMembersConfig,
  cfaAddProductToOrderConfig,
  commsDetailsCustomerConfig,
  commsDetailsTeamMembersConfig,
  bulkCustomerUploadConfig,
  headDivisionConfig,
  trackPoEditConfig,
  listCfaConfig,
  bulkCfaUploadConfig,
  bulkImportsConfig,
  bulkDivisionUploadConfig,
  bulkHeadDivisionUploadConfig,
  paymentTransactionConfig,
  bulkProductUploadConfig,
  cfaOrderDetailsUpload,
  cfaOrderDetailsDefault,
  cfaTrackPODetailsDefault,
  principalUserConfig,
  chatActionCreateInvoiceConfig,
  ledgerOutstandingConfig,
  workspaceConfig,
  chatActionSendPricesConfig,
  chatActionSendPricesEditConfig,
  chatActionViewOrderConfig,
  chatActionViewOrderEditConfig,
  chatActionSendLedgerConfig,
  chatActionSendInvoicesConfig,
  chatActionSendSchemesConfig,
  chatActionViewInvoiceConfig,
  zoeyPendingInvoiceConfig,
  principalPaymentsConfig,
  customerPaymentsConfig,
  cfaPaymentsConfig,
  zoeyOrderListConfig,
  zoeyPOListConfig,
  paymentRequestConfig,
  categoryConfig,

} from './configs';
import { ColumnConfig, ColumnKey } from './model';
import { zoeyDraftListConfig } from './configs/zoey-ai/draft-list-config';
import { TableKey } from '@zonofi/shared';

export const TABLE_CONFIG_FEATURE_KEY = 'tableConfig';

interface TableConfig {
  config: Record<TableKey, Record<any, ColumnConfig>> | undefined;
}

export const initialTableConfigState: TableConfig = {
  config: {
    cfaTrackPO: cfaTrackPOConfig,
    customerTrackPO: customerTrackPOConfig,
    principalOrders: principalOrderConfig,
    customerOrders: customerOrderConfig,
    cfaOrders: cfaOrderConfig,
    principalSchemes: principalSchemeConfig,
    cfaSchemes: cfaSchemeConfig,
    customerSchemes: customerSchemeConfig,
    customers: customerConfig,
    orderDetailsUpload: orderDetailsUploadConfig,
    cfaOrderDetailsUpload: cfaOrderDetailsUploadConfig,
    cfaOrderDetailsDefault: cfaOrderDetailsDefaultConfig,
    principalOrderDetailsDefault: principalOrderDetailsDefaultConfig,
    customerOrderDetailsDefault: customerOrderDetailsDefaultConfig,
    cfaCustomers: cfaCustomerConfig,
    cfaSelectCustomer: cfaSelectCustomerConfig,
    cart: cartConfig,
    cfaTrackPODetailsEdit: cfaTrackPODetailsEditConfig,
    cfaTrackPODetailsDefault: cfaTrackPODetailsDefault,
    customerTrackPODetails: customerTrackPODetailsConfig,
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
    principalInvoice: principalInvoiceConfig,
    customerInvoice: customerInvoiceConfig,
    cfaInvoice: cfaInvoiceConfig,
    divisions: divisionConfig,
    supportCustomers: supportCustomers,
    productsMapping: productMappingConfig,
    invoiceDetails: invoiceDetailsConfig,
    principalProductsCfa: productsCfaConfig,
    principalSchemesCfa: schemesCfaConfig,
    supportUser: supportUserConfig,
    assignedCustomers: assignedCustomersConfig,
    supportUserManageAccess: supportUserManageAccessConfig,
    commsCustomers: commsCustomerConfig,
    commsTeamMembers: commsTeamMembersConfig,
    cfaAddProductToOrder: cfaAddProductToOrderConfig,
    commsDetailsCustomers: commsDetailsCustomerConfig,
    commsDetailsTeamMembers: commsDetailsTeamMembersConfig,
    bulkCustomerUpload: bulkCustomerUploadConfig,
    headDivisions: headDivisionConfig,
    trackPoEdit: trackPoEditConfig,
    listCfaConfig: listCfaConfig,
    bulkCfaUpload: bulkCfaUploadConfig,
    bulkUploadImportsConfig: bulkImportsConfig,
    bulkDivisionUpload: bulkDivisionUploadConfig,
    bulkHeadDivisionUpload: bulkHeadDivisionUploadConfig,
    paymentTransaction: paymentTransactionConfig,
    bulkProductUpload: bulkProductUploadConfig,
    orderDetailsUploadCon: cfaOrderDetailsUpload,
    orderDetailsDefault: cfaOrderDetailsDefault,
    principalUser: principalUserConfig,
    chatActionCreateInvoice: chatActionCreateInvoiceConfig,
    chatActionSendPrices: chatActionSendPricesConfig,
    chatActionSendPricesEdit: chatActionSendPricesEditConfig,
    chatActionViewOrder: chatActionViewOrderConfig,
    chatActionViewOrderEdit: chatActionViewOrderEditConfig,
    chatActionSendInvoices: chatActionSendInvoicesConfig,
    chatActionSendSchemes: chatActionSendSchemesConfig,
    ledgerOutstanding: ledgerOutstandingConfig,
    workspace: workspaceConfig,
    chatActionSendLedger: chatActionSendLedgerConfig,
    chatActionViewInvoice: chatActionViewInvoiceConfig,
    zoeyPendingInvoice: zoeyPendingInvoiceConfig,
    principalPayments: principalPaymentsConfig,
    customerPayments: customerPaymentsConfig,
    cfaPayments: cfaPaymentsConfig,
    zoeyOrderList: zoeyOrderListConfig,
    zoeyPOList: zoeyDraftListConfig,
    paymentRequest: paymentRequestConfig,
    category: categoryConfig,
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
