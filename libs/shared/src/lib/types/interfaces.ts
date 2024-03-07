import {
  ArithmeticOperatorInputOptions,
  ChatActionType,
  InputKeyboardType,
  ListInputItemOptions,
  Operator,
  StringInputItemOptions,
} from './enum';
import { ValidationRule } from '../helpers/function-types';
import { StyleProp, TextStyle } from 'react-native';

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export type DrawerInputTypes =
  | 'textInput'
  | 'dropdownInput'
  | 'checkboxDropdownInput'
  | 'datePicker';

export interface DrawerInput {
  inputType: DrawerInputTypes;
  name: string;
  required: boolean;
  label: string;
  placeholder?: string;
  prefixType?: 'mobile' | 'currency';
  inputValueType?: 'integer' | 'email' | 'mobileNumber' | 'postalCode';
  customBlock?: boolean;
}

export interface DrawerBlock {
  inputs?: DrawerInput[];
  customBlock?: string;
}

export interface DrawerSection {
  sectionName: string;
  sectionId?: string;
  blocks?: DrawerBlock[];
  isCustomSection?: boolean;
}

export interface DrawerConfigValues {
  tabName: string;
  sections: DrawerSection[];
}

export type DrawerKey =
  | ProductDrawerKey
  | CustomerDrawerKey
  | CFADrawerKey
  | HeadDivisionDrawerKey
  | DivisionDrawerKey;

export type ProductDrawerKey = 'details' | 'inventory' | 'cfa';

export type DivisionDrawerKey = 'details';

export type CustomerDrawerKey = 'details' | 'address' | 'link';

export type CFADrawerKey = 'details';

export type HeadDivisionDrawerKey = 'details';

export type ColumnKey =
  | CFATrackPOColumnKey
  | CustomerTrackPOColumnKey
  | CustomerOrdersColumnKey
  | PrincipalOrdersColumnKey
  | PrincipalSchemesColumnKey
  | CustomerSchemesColumnKey
  | CFASchemesColumnKey
  | CustomersColumnKey
  | OrderDetailsUploadColumnKey
  | CfaOrderDetailsDefaultColumnKey
  | PrincipalOrderDetailsDefaultColumnKey
  | CustomerOrderDetailsDefaultColumnKey
  | CfaCustomersColumnKey
  | CustomerReturnDetailsColumnKey
  | CfaProductColumnKey
  | CfaAddProductToOrderConfig
  | PrincipalProductColumnKey
  | CustomerProductColumnKey
  | AssignedCustomersColumnKey
  | OrderEditColumnKey
  | CFATrackPODetailsColumnKey
  | CustomerTrackPODetailsColumnKey
  | ChatActionCreateInvoiceColumnKey
  | ChatActionSendPricesColumnKey
  | ChatActionSendPricesEditColumnKey;

export type ChatActionCreateInvoiceColumnKey =
  | 'skuCode'
  | 'title'
  | 'pts'
  | 'orderedQty'
  | 'invoicedQty'
  | 'invoicedAmt';

export type ChatActionSendPricesColumnKey =
  | 'skuCodeSelection'
  | 'title'
  | 'moq'
  | 'margin'
  | 'mrp'
  | 'price';

  export type ChatActionSendLedgerColumnKey =
    | 'documentNo'
    | 'division'
    | 'documentType'
    | 'credited'
    | 'debit'
    | 'balance'
    | 'referenceNo';

  export type ChatActionSendPricesEditColumnKey =
    | 'skuCode'
    | 'title'
    | 'moq'
    | 'margin'
    | 'mrp'
    | 'currentPrice'
    | 'newPrice'
    | 'action';

  export type ChatActionViewOrderColumnKey =
    | 'skuCode'
    | 'title'
    | 'moq'
    | 'price'
    | 'quantity'
    | 'total';

  export type ChatActionViewOrderEditColumnKey =
    | 'skuCode'
    | 'title'
    | 'moq'
    | 'price'
    | 'quantity'
    | 'total'
    | 'action';

  export type CustomerReturnDetailsColumnKey =
    | 'batchNumber'
    | 'title'
    | 'returnCoNo'
    | 'expiryDate'
    | 'invoiceNumber'
    | 'pts'
    | 'category'
    | 'type'
    | 'quantity'
    | 'creditNoteNumber'
    | 'creditNoteDate'
    | 'creditNoteAmount'
    | 'cfaRemarks';

  export type CfaReturnDetailsEditColumnKey =
    | 'batchNumber'
    | 'title'
    | 'quantity'
    | 'invoiceNumber'
    | 'pts'
    | 'categoryExpiry'
    | 'type'
    | 'status'
    | 'actions';

  export type CfaReturnDetailsColumnKey =
    | 'batchNumber'
    | 'title'
    | 'returnCoNo'
    | 'quantity'
    | 'invoiceNumber'
    | 'pts'
    | 'categoryExpiry'
    | 'type'
    | 'creditNoteAmount'
    | 'creditNoteDate'
    | 'creditNoteNumber'
    | 'status'
    | 'cfaRemarks';

  export type CustomerReturnsAllColumnKey =
    | 'returnOrderNo'
    | 'returnCoNo'
    | 'date'
    | 'status'
    | 'returnAmt'
    | 'batchCount'
    | 'cfaName'
    | 'headDivisionName'
    | 'download'
    | 'debitNote';

  export type ReturnsDraftColumnKey =
    | 'returnOrderNo'
    | 'returnCoNo'
    | 'status'
    | 'returnAmt'
    | 'batchCount'
    | 'cfaName'
    | 'headDivisionName'
    | 'download'
    | 'createdDate'
    | 'debitNote';

  export type CfaReturnsAllColumnKey =
    | 'returnOrderNo'
    | 'returnCoNo'
    | 'date'
    | 'status'
    | 'returnAmt'
    | 'batchCount'
    | 'customerName'
    | 'headDivisionName'
    | 'download'
    | 'debitNote';

  export type CustomerTrackPOColumnKey =
    | 'poNo'
    | 'orderDate'
    | 'status'
    | 'skuCount'
    | 'orderedValue'
    | 'discount'
    | 'invoicedQty'
    | 'invoicedAmount'
    | 'download'
    | 'invoicedItems'
    | 'invoicedValue'
    | 'orderedBy';
  export type CFATrackPOColumnKey = CustomerTrackPOColumnKey | 'customerName';

  export type CustomerTeamInvitesColumnKey =
    | 'user'
    | 'role'
    | 'status'
    | 'actions';

  export type CFATeamInvitesColumnKey =
    | 'user'
    | 'role'
    | 'divisionsCFALocation'
    | 'status'
    | 'actions';

  export type PrincipalTeamInvitesColumnKey =
    | 'user'
    | 'role'
    | 'divisionsCFALocation'
    | 'status'
    | 'customer'
    | 'actions';

  export type SupportUserColumnKey =
    | 'user'
    | 'mobile'
    | 'email'
    | 'access'
    | 'manage'
    | 'action';

  export type PrincipalUserColumnKey =
    | 'user'
    | 'mobile'
    | 'email'
    | 'gst'
    | 'action';

  export type AssignedCustomersColumnKey = 'customers' | 'roleAndExpiryDate';

  export type PrincipalOrdersColumnKey =
    | 'orderNo'
    | 'poNo'
    | 'orderDate'
    | 'status'
    | 'coNo'
    | 'skuCount'
    | 'orderedValue'
    | 'orderSaving'
    | 'invoiceNo'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'download'
    | 'subTotal'
    | 'orderedBy'
    | 'totalQty'
    | 'totalOrderValue'
    | 'divisions'
    | 'cfa'
    | 'invoicedItems'
    | 'invoicedValue'
    | 'orderValue'
    | 'headerDivision'
    | 'customerName';

  export type CustomerOrdersColumnKey =
    | 'orderNo'
    | 'poNo'
    | 'orderDate'
    | 'status'
    | 'coNo'
    | 'skuCount'
    | 'orderedValue'
    | 'orderSaving'
    | 'invoiceNo'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'download'
    | 'subTotal'
    | 'orderedBy'
    | 'totalQty'
    | 'totalOrderValue'
    | 'divisions'
    | 'cfa'
    | 'invoicedItems'
    | 'invoicedValue'
    | 'orderValue'
    | 'headerDivision';

  export type CfaOrdersColumnKey =
    | 'orderNo'
    | 'poNo'
    | 'orderDate'
    | 'status'
    | 'customerName'
    | 'coNo'
    | 'skuCount'
    | 'orderedValue'
    | 'orderSaving'
    | 'invoiceNo'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'download'
    | 'orderedBy'
    | 'totalQty'
    | 'divisions'
    | 'bouncedAmt'
    | 'bouncedQty'
    | 'headerDivision'
    | 'cfa';

  export type PrincipalSchemesColumnKey =
    | 'schemeCode'
    | 'status'
    | 'skuCode'
    | 'schemeTitle'
    | 'schemeType'
    | 'pts'
    | 'minQty'
    | 'freeQty'
    | 'discount';

  export type CFASchemesColumnKey =
    | 'schemeCode'
    | 'status'
    | 'skuCode'
    | 'schemeTitle'
    | 'schemeType'
    | 'pts'
    | 'minQty'
    | 'freeQty'
    | 'discount';

  export type CustomerSchemesColumnKey =
    | 'customerSchemeCode'
    | 'status'
    | 'skuCode'
    | 'schemeTitle'
    | 'schemeType'
    | 'pts'
    | 'minQty'
    | 'freeQty'
    | 'discount'
    | 'addToCart';

  export type ProductsColumnKey =
    | 'skuCode'
    | 'status'
    | 'productTitle'
    | 'pts'
    | 'currentStock'
    | 'taxCategory'
    | 'cfaInventory'
    | 'moq'
    | 'addToCart';

  export type DivisionColumnKey =
    | 'name'
    | 'divisionCode'
    | 'headerDivisionName'
    | 'headerDivisionCode'
    | 'noOfCustomers'
    | 'action';

  export type WorkspaceColumnKey =
    | 'moduleName'
    | 'activeSettings'
    | 'lastUpdated'
    | 'action';

  export type HeadDivisionColumnKey = 'name' | 'code' | 'action';

  export type CustomersColumnKey =
    | 'customerSelection'
    | 'customerName'
    | 'status'
    | 'customerCode'
    | 'mobileNumber'
    | 'numberOfDivisions'
    | 'dlNumber'
    | 'groups'
    | 'teamMember'
    | 'action'
    | 'gstNumber';

  export type CfaCustomersColumnKey =
    | 'customerName'
    | 'status'
    | 'customerCode'
    | 'mobileNumber'
    | 'cfaAction'
    | 'gstNumber'
    | 'inCart';

  export type BulkImportsColumnKey =
    | 'sNO'
    | 'fileName'
    | 'timeOfUpload'
    | 'taskType'
    | 'noOfRecords'
    | 'processed'
    | 'uploaded'
    | 'failed'
    | 'taskStatus';

  export type BulkProductColumnKey =
    | 'productName'
    | 'description'
    | 'skuCode'
    | 'upcCode'
    | 'hsnCode'
    | 'headDivisionCode'
    | 'divisionCode'
    | 'manufacturingDate'
    | 'expiryDate'
    | 'expiryBeforeAfter'
    | 'expiryPeriod'
    | 'buyerPrice'
    | 'sellerPrice'
    | 'mrp'
    | 'taxCategory'
    | 'minOrderQuantity'
    | 'maxOrderQuantity'
    | 'baseUnitOfMeasurement'
    | 'quantity'
    | 'packSize'
    | 'quantityMultiplier'
    | 'currentStock'
    | 'cfaInventory'
    | 'sales'
    | 'inventoryDays'
    | 'sortOrder'
    | 'shelfLife'
    | 'conditions'
    | 'warrantyInformation'
    | 'grossWeight'
    | 'netWeight'
    | 'volume'
    | 'cfa'
    | 'action';

  export type BulkCustomersColumnKey =
    | 'firmName'
    | 'customerName'
    | 'customerCode'
    | 'mobileNumber'
    | 'email'
    | 'cfa'
    | 'division'
    | 'gstNumber'
    | 'cstNumber'
    | 'licenseNumber'
    | 'licenseExpiryDate'
    | 'grossCreditLimit'
    | 'creditLimitPeriod'
    | 'addressLine1'
    | 'addressLine2'
    | 'city'
    | 'pinCode'
    | 'state'
    | 'shippingAddressIsSameAsPhysicalAddress'
    | 'shippingAddressLine1'
    | 'shippingAddressLine2'
    | 'shippingPinCode'
    | 'shippingCity'
    | 'shippingState'
    | 'actions';

  export type BulkCfaCoulmnkey =
    | 'cfaName'
    | 'cfaCode'
    | 'mobileNumber'
    | 'email'
    | 'pinCode'
    | 'state'
    | 'city'
    | 'actions';

  export type BulkDivisionColumnkey =
    | 'divisionName'
    | 'divisionCode'
    | 'headDivisionName'
    | 'actions';

  export type BulkHeadDivisionColumnKey =
    | 'headDivisionName'
    | 'headDivisionCode'
    | 'actions';

  export type CfaSelectCustomerColumnKey =
    | 'customerName'
    | 'status'
    | 'customerCode'
    | 'mobileNumber'
    | 'gstNumber'
    | 'placeOrder';

  export type OrderDetailsUploadColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'dtProductTitle'
    | 'productTitle'
    | 'uploadedQty'
    | 'orderedQty'
    | 'pts'
    | 'orderedAmt'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'tax'
    | 'orderSaving'
    // | 'invoicedValue'
    // | 'fulfilledOrderQuantity'
    // | 'fulFilledOrderValue'
    | 'bouncedOrderQuantity'
    | 'bouncedOrderValue'
    // | 'recommendedOrderValue'
    | 'scheme'
    | 'division'
    | 'headerDivision'
    // | 'cfaName'
    | 'actualNumberOfPlacedItems'
    | 'actualValueOfPlacedItems'
    // | 'numberOfFulfilledItems'
    // | 'valueOfFulfilledItems'
    | 'numberOfBouncedItems'
    | 'valueOfBouncedItems'
    // | 'erpOrderNumber'
    | 'invoiceNumber'
    | 'CO';

  export type OrderEditUploadColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'dtProductTitle'
    | 'productTitle'
    | 'orderedQty'
    | 'uploadedQty'
    | 'multiMapping'
    | 'pts'
    | 'orderedAmt'
    | 'actions';

  export type OrderEditColumnKey =
    | 'skuCode'
    | 'productTitle'
    | 'orderedQty'
    | 'uploadedQty'
    | 'multiMapping'
    | 'pts'
    | 'orderedAmt'
    | 'actions';

  export type CfaOrderDetailsUploadColumnKey =
    | OrderDetailsUploadColumnKey
    | 'actions'
    | 'multiMapping';

  export type CfaOrderDetailsUploadColumnKey_ =
    | OrderDetailsUploadColumnKey
    | 'multiMapping';

  export type CustomerOrderDetailsDefaultColumnKey =
    | 'skuCode'
    | 'productTitle'
    | 'orderedQty'
    | 'pts'
    | 'orderedAmt'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'tax'
    | 'orderSaving'
    | 'bouncedOrderQuantity'
    | 'bouncedOrderValue'
    | 'scheme'
    | 'division'
    | 'headerDivision'
    | 'actualNumberOfPlacedItems'
    | 'actualValueOfPlacedItems'
    | 'numberOfBouncedItems'
    | 'valueOfBouncedItems'
    | 'invoiceNumber'
    | 'CO';

  export type CfaOrderDetailsDefaultColumnKey =
    | CustomerOrderDetailsDefaultColumnKey
    | 'actions';
  export type CfaOrderDetailsDefaultColumnKey_ =
    CustomerOrderDetailsDefaultColumnKey;

  export type PrincipalOrderDetailsDefaultColumnKey =
    CustomerOrderDetailsDefaultColumnKey;

  export type UploadOrderDetailsColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'productTitle'
    | 'orderedQty'
    | 'pts'
    | 'orderedAmt'
    | 'invoicedQty'
    | 'invoicedAmt'
    | 'tax'
    | 'orderSaving'
    // | 'invoicedValue'
    // | 'fulfilledOrderQuantity'
    // | 'fulFilledOrderValue'
    | 'bouncedOrderQuantity'
    | 'bouncedOrderValue'
    // | 'recommendedOrderValue'
    | 'scheme'
    | 'division'
    | 'headerDivision'
    // | 'cfaName'
    | 'actualNumberOfPlacedItems'
    | 'actualValueOfPlacedItems'
    // | 'numberOfFulfilledItems'
    // | 'valueOfFulfilledItems'
    | 'numberOfBouncedItems'
    | 'valueOfBouncedItems'
    // | 'erpOrderNumber'
    | 'invoiceNumber'
    | 'CO';

  export type CustomerTrackPODetailsColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'coNo'
    | 'productTitle'
    | 'orderNo'
    | 'status'
    | 'pts'
    | 'orderedQty'
    | 'orderedAmt'
    | 'tax'
    | 'orderSaving'
    | 'divisions'
    | 'cfa'
    | 'invoicedItems'
    | 'invoicedValue';
  export type CFATrackPODetailsColumnKey =
    | CustomerTrackPODetailsColumnKey
    | 'roundedAmount'
    | 'packSize'
    | 'dtProductTitle'
    | 'uploadedQty'
    | 'actions';
  export type CFATrackPODetailsDefaultKey =
    | CustomerTrackPODetailsColumnKey
    | 'roundedAmount'
    | 'packSize'
    | 'dtProductTitle'
    | 'uploadedQty';

  export type TrackPOEditColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'dtProductTitle'
    | 'productTitle'
    | 'orderNo'
    | 'status'
    | 'pts'
    | 'orderedAmt'
    | 'tax'
    | 'orderSaving'
    | 'packSize'
    | 'uploadedQty'
    | 'orderedQty';

  export type CartColumnKey =
    | 'skuCode'
    | 'productTitle'
    | 'dtProductTitle'
    | 'division'
    | 'pts'
    | 'tax'
    | 'savings'
    | 'total'
    | 'packSize'
    | 'uploadedQty'
    | 'moq'
    | 'action';

  export type CustomerProductColumnKey =
    | 'skuCodeSelection'
    | 'productTitle'
    | 'pts'
    | 'ptr'
    | 'scheme'
    | 'currentStock'
    | 'margin'
    | 'cfaInventory'
    | 'packSize'
    | 'addToCart';

  export type ProductsMappingColumnKey =
    | 'sequence'
    | 'skuCode'
    | 'productTitle'
    | 'dtProductTitle'
    | 'pts'
    // | 'currentStock'
    | 'uploadedQty'
    | 'orderedQty'
    | 'packSize'
    | 'status';

  export type ProductsCfaColumnKey =
    | 'cfa'
    | 'currentStock'
    | 'divisions'
    | 'moq';

  export type SchemesCfaColumnKey = 'cfa' | 'currentStock';

  export type CfaProductColumnKey =
    | 'skuCode'
    | 'status'
    | 'productTitle'
    | 'pts'
    | 'ptr'
    | 'scheme'
    | 'margin'
    | 'taxCategory'
    | 'packSize';

  export type CfaAddProductToOrderConfig =
    | 'skuCodeSelection'
    | 'status'
    | 'productTitle'
    | 'pts'
    | 'ptr'
    | 'scheme'
    | 'margin'
    | 'taxCategory'
    | 'packSize'
    | 'addToOrder';

  export type PrincipalProductColumnKey =
    | 'skuCode'
    | 'status'
    | 'productTitle'
    | 'pts'
    | 'ptr'
    | 'scheme'
    | 'margin'
    | 'taxCategory'
    | 'packSize'
    | 'action';

  export type RecommendedProductsColumnKey =
    | 'skuCodeAndProductTitle'
    | 'savings'
    | 'stock'
    | 'sales'
    | 'ptr'
    | 'pts'
    | 'margin'
    | 'tax'
    | 'total'
    | 'packSize'
    | 'recommendedQty';
  export type BatchNumberLookupColumnKey =
    | 'batchNumber'
    | 'productTitle'
    | 'pts'
    | 'expiryDate'
    | 'category'
    | 'returnQty'
    | 'status';
  export type CustomerManualReturnColumnKey =
    | 'batchNumber'
    | 'title'
    | 'expiryDate'
    | 'pts'
    | 'invoiceNumber'
    | 'category'
    | 'quantity'
    | 'delete';

  export type CustomerDraftReturnColumnKey =
    | 'batchNumber'
    | 'title'
    | 'expiryDate'
    | 'pts'
    | 'invoiceNumber'
    | 'category'
    | 'quantity';

  export type LedgerColumnKey =
    | 'documentNumber'
    | 'date'
    | 'division'
    | 'documentType'
    | 'credited'
    | 'debited'
    | 'balance'
    | 'referenceNumber'
    | 'clearingDate'
    | 'action';

  export type LedgerOutstandingKey =
    | 'documentNumber'
    | 'date'
    | 'division'
    | 'documentType'
    | 'credited'
    | 'referenceNumber'
    | 'clearingDate'
    | 'balance';

  export type CustomerInvoiceColumnKey =
    | 'invoiceNumber'
    | 'invoiceDate'
    | 'status'
    | 'dueDate'
    | 'invoiceAmount'
    | 'amountPaid'
    | 'paymentId'
    | 'action'
    | 'orderNumber'
    | 'coNumber';

  export type PrincipalInvoiceColumnKey =
    | CustomerInvoiceColumnKey
    | 'customerName';

  export type CFAInvoiceColumnKey = PrincipalInvoiceColumnKey;

  export type InvoiceDetailsColumnKey =
    | 'skuCode'
    | 'productTitle'
    | 'batchAndExpiryDate'
    | 'pts'
    | 'orderedQuantity'
    | 'invoicedQuantity'
    | 'schemeSavings'
    | 'taxAmount'
    | 'invoicedAmount'
    | 'orderId'
    | 'poNo'
    | 'coNo'
    | 'mrp'
    | 'freeQuantity'
    | 'bouncedQuantity'
    | 'ptr';

  export type TableKey =
    | 'cfaTrackPO'
    | 'customerTrackPO'
    | 'principalOrders'
    | 'customerOrders'
    | 'principalSchemes'
    | 'customerSchemes'
    | 'cfaSchemes'
    | 'customers'
    | 'orderDetailsUpload'
    | 'cfaOrderDetailsUpload'
    | 'cfaOrderDetailsDefault'
    | 'principalOrderDetailsDefault'
    | 'customerOrderDetailsDefault'
    | 'cfaCustomers'
    | 'cfaSelectCustomer'
    | 'cfaOrders'
    | 'cfaTrackPODetails'
    | 'customerTrackPODetails'
    | 'cart'
    | 'customerProducts'
    | 'cfaProducts'
    | 'principalProducts'
    | 'recommendedProducts'
    | 'batchNumberLookupConfig'
    | 'bankAccounts'
    | 'upiIds'
    | 'customerReturns'
    | 'cfaReturns'
    | 'principalReturns'
    | 'principalReturnDetails'
    | 'cfaReturnDetails'
    | 'cfaDraftReturn'
    | 'cfaManualReturn'
    | 'customerReturnDetails'
    | 'customerDraftReturn'
    | 'customerManualReturn'
    | 'principalTeamInvites'
    | 'customerTeamInvites'
    | 'cfaTeamInvites'
    | 'ledger'
    | 'returnsDraft'
    | 'divisions'
    | 'supportCustomers'
    | 'productsMapping'
    | 'invoiceDetails'
    | 'principalProductsCfa'
    | 'principalSchemesCfa'
    | 'supportUser'
    | 'assignedCustomers'
    | 'supportUserManageAccess'
    | 'commsCustomers'
    | 'commsTeamMembers'
    | 'cfaAddProductToOrder'
    | 'commsDetailsCustomers'
    | 'commsDetailsTeamMembers'
    | 'bulkCustomerUpload'
    | 'cfaAddProductToOrder'
    | 'headDivisions'
    | 'trackPoEdit'
    | 'listCfaConfig'
    | 'bulkCfaUpload'
    | 'bulkUploadImportsConfig'
    | 'bulkDivisionUpload'
    | 'bulkHeadDivisionUpload'
    | 'paymentTransaction'
    | 'bulkProductUpload'
    | 'orderDetailsUploadCon'
    | 'orderDetailsDefault'
    | 'cfaTrackPODetailsDefault'
    | 'principalUser'
    | 'chatActionCreateInvoice'
    | 'chatActionSendPrices'
    | 'chatActionSendPricesEdit'
    | 'chatActionViewOrder'
    | 'chatActionViewOrderEdit'
    | 'chatActionSendLedger'
    | 'principalInvoice'
    | 'cfaInvoice'
    | 'customerInvoice'
    | 'ledgerOutstanding'
    | 'workspace';

export type BankAccountColumnKey =
  | 'bankName'
  | 'accountNumber'
  | 'accountHolderName'
  | 'ifscCode'
  | 'alias'
  | 'settings';

export type UPIIdColumnKey =
  | 'UPIId'
  | 'phoneNumber'
  | 'UPIAccountHolderName'
  | 'settings';

export type SupportCustomersColumnKey =
  | 'customerName'
  | 'customerCode'
  | 'select'
  | 'role';

export type SupportUserManageAccessColumnKey =
  | 'access'
  | 'role'
  | 'cfaLocation'
  | 'expiryDate'
  | 'action';
export type CommsCustomersColumnKey =
  | 'customerName'
  | 'customerCode'
  | 'city'
  // | 'role'
  // | 'state'
  | 'added';
export type CommsDetailsCustomersColumnKey =
  | 'customerName'
  | 'customerCode'
  | 'city'
  | 'state'
  | 'action';

export type CommsTeamMembersColumnKey =
  | 'teamMemberName'
  | 'type'
  | 'mobile'
  | 'status'
  | 'role'
  | 'added';

export type CommsDetailsTeamMembersColumnKey =
  | 'teamMemberName'
  | 'type'
  | 'city'
  | 'state'
  | 'role'
  // | 'mobile'
  // | 'status'
  | 'action';

export type CFAListColumnKey =
  | 'cfaName'
  | 'status'
  | 'mobile'
  | 'cfaCode'
  | 'city'
  | 'state'
  | 'pincode'
  | 'divisions'
  | 'customers'
  | 'options';

export type PaymentTransactionKey =
  | 'invoiceDate'
  | 'dueDate'
  | 'invoiceNumber'
  | 'invoiceAmount'
  | 'amountCleared'
  | 'totalSettled'
  | 'totalPending';

export interface ColumnConfig {
  name: string;
  field?: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
  alignment?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  isHyperlink?: boolean;
  isVisible?: boolean;
  isCheckboxField?: boolean;
  checkboxIcon?: string;
  isComponent?: boolean;
  handleCheckboxClick?: () => void;
  color?: string;
  headerColor?: string;
  headerFontSize?: number;
  headerExtra?: {
    type: string;
    title?: string;
    details?: string;
    handleClick?: React.Dispatch<React.SetStateAction<boolean>>;
  };
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  permissions?: Array<string>;
  status?: string[];
  paddingLeft?: number;
}

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export interface SharedContext {
  route: string;
  orderId: number;
}

export interface Font {
  fontFamily: string;
  fontWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

export interface PaymentErrorBottomSheetModalRef {
  showBottomSheetModal: () => void;
}

export interface FormValue {
  value?: any;
  key: string;
  isValid?: boolean;
}

export interface Inputs {
  title?: string;
  validationRules?: ValidationRule[];
  initialValue?: string;
  mask?: string;
  maskType?: string;
  label: string;
  mode?: string;
  key?: string;
  placeholder?: string;
  errorStrings?: string[];
  inputKeyBoardType?: InputKeyboardType;
  prefixText?: string;
  outlineColor?: string;
  maxLength?: number;
  disabled?: boolean;
  autoCapitalized?: boolean;
  pasteDisabled?: boolean;
  backgroundColor?: string;
  cursorHidden?: boolean;
}

export interface ShimmerTextRefObject {
  show: () => void;
  hide: () => void;
}

export interface ShimmerRefObject {
  show: () => void;
  hide: () => void;
}
export interface CalendarCarouselObject {
  date: string;
  day: string;
}

export interface CollectionListItem {
  amount: string;
  name: string;
  lastPaidDate: string;
  dueDate: string;
}

export interface RoutesListItem {
  address: string;
  id: string;
}
export interface UnpaidItemInvoice {
  id: string;
  amount: number;
  invoiceNumber: string;
  date: string;
  days: string;
}

export interface DropDownOptions {
  mainText: any;
  subText?: string;
  icon?: React.ReactChild;
  id: string;
  slug?: any;
  textStyle?: StyleProp<TextStyle>;
}

export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size: number;
  data: any;
  type?: string;
}

interface CartButton {
  background: string;
  iconColor: string;
  bubbleColor: string;
  textColor: string;
}

export interface AppTheme {
  dark: Theme;
  light: Theme;
  zonoDigital: {
    light: Theme;
  };
}
export enum CurrentTheme {
  light = 'light',
  dark = 'dark',
  zonoDigital = 'zonoDigital',
}

export enum DocumentMimeTypes {
  PDF = 'application/pdf',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  XLS = 'application/vnd.ms-excel',
  XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  CSV = 'text/csv',
  TXT = 'text/plain',
}

export interface TagStyle {
  backgroundColor: string;
  borderColor: string;
  text: string;
  borderRadius: number;
}

export interface TooltipStyle {
  color?: string;
  text?: string;
}
export interface Theme {
  primary: string;
  secondary: string;
  teritiary: string;
  linearGradient: {
    primary: string;
    secondary: string;
  };
  background?: {
    primary: string;
    secondary: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  dropDown: {
    background: string;
    primary: string;
    arrow: string;
    borderColor: string;
  };
  principalCard: {
    background: string;
    default: string;
    success: string;
    danger: string;
    heading: string;
    divider: string;
  };
  sideBar: {
    background: string;
    foreground: string;
    background2: string;
    right: {
      iconColor: string;
      hoverIconColor: string;
    };
  };
  feed: {
    background: string;
    heading: string;
    highlight: string;
    icon: string;
    itemBackground: string;
    iconBackground: string;
  };
  graphs: {
    background: string;
    header: string;
    border: string;
    stroke: string;
    legend: string;
    footer: string;
  };
  highlight: {
    primary: string;
    secondary: string;
    teritiary: string;
    divider: {
      primary: string;
    };
    underline: string;
    text: string;
  };
  datepicker: {
    background: string;
    text: string;
  };
  principalHeader: {
    background: string;
    header: string;
    foreground: string;
    border: string;
  };
  table: {
    firstRow: string;
    secondRow: string;
    linearGradient: {
      primary: string;
      secondary: string;
    };
    card: string;
    tag: string;
    highlight: string;
    foreground: {
      primary: string;
      secondary: string;
    };
    underline: string;
  };
  header: {
    primary: string;
    secondary: string;
  };
  status: {
    success: string;
    danger: string;
    default: string;
    neutral: string;
    accent: string;
    background: {
      success: string;
      danger: string;
      default: string;
      neutral: string;
      accent: string;
    };
  };
  drawer: {
    background: string;
    header: string;
    border: string;
    foreground: string;
    expandedId: {
      primary: string;
      secondary: string;
    };
    tab: string;
    selectedTab: string;
  };
  tag: string;
  calendar: {
    background: string;
    border: string;
  };
  filter: {
    background: string;
    text: string;
    foreground: string;
    highlight: string;
    input: string;
    border: string;
    header: string;
    divider: string;
    tick: string;
  };
  columnFilter: {
    background: string;
    text: string;
    border: string;
    checkBoxUnchecked: string;
  };
  principalSelection: {
    header: string;
    border: string;
    background: string;
    divider: string;
    footer: string;
    foreground: string;
    tag: string;
    text: string;
  };
  communication: {
    background: string;
    foreground: string;
    border: string;
    primaryButton: { text: string; background: string };
    sideListBackground: string;
    underline: string;
    accordionIcon: string;
    containerBg: string;
    myChatBubbleBg: string;
    userChatBubbleBg: string;
    sendIcon: string;
  };
  teamList: {
    icon: string;
    button: { primary: string; secondary: string; background: string };
    text: string;
    backGround: { primary: string; secondary: string; bg03: string };
  };
  listItems: {
    listItemColor1: string;
    listItemColor2: string;
    listItemColor3: string;
    listItemColor4: string;
    listItemColor5: string;
    listItemColor6: string;
    listItemColor7: string;
    listItemColor8: string;
    listItemColor9: string;
    listItemColor10: string;
    listItemColor11: string;
  };
  addToCart: {
    input: string;
    backGround: string;
  };
  gradientButton: object;
  button: {
    primary: string;
    hover: string;
  };
  gradientFilter: object;
  menu: {
    background: string;
  };
  enableEdit: boolean;
  opacity: {
    primary: string;
  };
  opacity1: {
    primary: string;
  };
  dateRangePicker: {
    backdrop: string;
    background: string;
    heading: string;
  };
  details: { header: string; subheader: string };
  horizontalLine: {
    primary: string;
  };
  active: {
    primary: string;
  };
  input: {
    border: string;
    placeHolder: string;
    label: string;
  };
  closeIcon: string;
  orderTypeTags: {
    reorder: TagStyle;
    upload: TagStyle;
    email: TagStyle;
    manual: TagStyle;
    dterp: TagStyle;
  };
  returnTooltipTags: {
    accepted: TooltipStyle;
    rejected: TooltipStyle;
    templateNotFound: TooltipStyle;
    ticketCreated: TooltipStyle;
  };
  orderStatusTags: {
    submitted: TagStyle;
    waiting: TagStyle;
    billed: TagStyle;
    cancelled: TagStyle;
    inCart: TagStyle;
    draft: TagStyle;
  };
  returnStatusTags: {
    draft: TagStyle;
    submitted: TagStyle;
    waiting: TagStyle;
    transit: TagStyle;
    issued: TagStyle;
    rejected: TagStyle;
  };
  searchKeyTags: TagStyle;
  disabledButton: {
    background: string;
    text: string;
  };
  accordian: {
    openTitleBackground: string;
    closeTitleBackground: string;
  };
  filterButton: {
    selected: {
      backgroundColor: string;
      borderColor: string;
    };
    unselected: {
      backgroundColor: string;
      borderColor: string;
    };
  };
  orderClaims: {
    header: {
      background: string;
    };
    card: {
      background: string;
      border: string;
    };
  };
  cartButton: CartButton;
  headerCartButton: CartButton;
  selectedTab: {
    color: string;
  };
  blurBackground: {
    color: string;
  };
  fontConfig: {
    bold: Font;
    semiBold: Font;
    regular: Font;
    medium: Font;
    light: Font;
    italic: Font;
    boldItalic: Font;
    semiBoldItalic: Font;
    condensedRegular: Font;
    condensedSemiBold: Font;
    firaSansRegular: Font;
    thin?: Font;
    ultraThin?: Font;
    semiBoldRegFW?: Font;
  };
}

export interface ZonoTheme {
  background: {
    primary: string;
    secondary: string;
  };
  text: {
    primary: string;
    secondary: string;
  };
  cartButton: {
    background: string;
    iconColor: string;
    bubbleColor: string;
    textColor: string;
  };
  fontConfig: {
    bold: Font;
    medium: Font;
    regular: Font;
    italicRegular: Font;
    light: Font;
    thin: Font;
    ultraThin: Font;
  };
}

export type ListInputItem = {
  [key in ListInputItemOptions]: InputItem[];
};
export interface ListSearchInputItem {
  listInputItem: ListInputItem | object;
  searchTerm: string;
}

export type StringInputItem = {
  [key in StringInputItemOptions]: string;
};
export type ArithmeticOperatorInputItem = {
  [key in ArithmeticOperatorInputOptions]: ArithmeticOperator;
};

export type BooleanInputItem = {
  [key: string]: boolean;
};

export type CalendarInputItem = {
  [key: string]: string;
};

export interface InputItem {
  id: string | number;
  value: string;
  selected: boolean;
  icon?: string;
  parentId?: string | number;
  eitherOr?: boolean;
}
export interface ArithmeticOperator {
  operator: Operator;
  value: number;
}
export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem | object;
  booleanInputItem: BooleanInputItem | object;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | object;
  calendarInputItem?: StringInputItem | object;
}

export interface ChannelMetadata {
  id: string;
  description?: string;
  latestMessage?: string;
  latestMessageTimeToken?: string;
  latestTransactionMessage?: string;
  channelName: string;
  type: string;
  isActive: boolean;
}

export interface UnreadMessageCount {
  type: string;
  count: number;
}

export interface ChatActionNoteOption {
  id: string;
  label: string;
}
