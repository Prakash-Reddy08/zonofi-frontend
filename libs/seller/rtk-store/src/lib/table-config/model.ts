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
  | CfaOrderDetailsViewColumnKey
  | CfaOrderDetailsEditColumnKey
  | PrincipalOrderDetailsViewColumnKey
  | PrincipalOrderDetailsEditColumnKey
  | CustomerOrderDetailsDefaultColumnKey
  | CfaCustomersColumnKey
  | CustomerReturnDetailsColumnKey
  | CfaProductColumnKey
  | CfaAddProductToOrderConfig
  | PrincipalProductColumnKey
  | CustomerProductColumnKey
  | AssignedCustomersColumnKey
  | OrderEditColumnKey
  | CFATrackPODetailsEditKey
  | CFATrackPODetailsViewKey
  | CustomerTrackPODetailsColumnKey
  | ChatActionCreateInvoiceColumnKey
  | ChatActionSendPricesColumnKey
  | ChatActionSendPricesEditColumnKey
  | ZoeyPendingInvoiceColumnKey
  | PriceListColumnKey
  | PriceProductListColumnKey
  | WabaUserReportColumnKey
  | ChatActionViewCampaignColumnKey
  | PrincipalReportsColumnKey
  | CustomerReportsColumnKey
  | CfaReportsColumnKey
  | SendInvoicedProductsColumnKey
  | SalesTeamClockInReportColumnKey;

export type PriceListColumnKey =
  | 'name'
  | 'code'
  | 'status'
  | 'criteria'
  | 'createdOn'
  | 'options'
  | 'filterby'
  | 'numProducts'
  | 'cfa'
  | 'customer'
  | 'segment';

export type PriceProductListColumnKey =
  // | 'sNo'
  | 'skuCode'
  | 'productTitle'
  | 'status'
  | 'categories'
  | 'sellingPrice'
  | 'marginPrice'
  | 'newBuyingPrice'
  | 'newSellingPrice'
  | 'currentPrice'
  | 'marginPriceInput'
  | 'sellingPriceInput';

export type PriceProductList2ColumnKey =
  // | 'sNo'
  | 'skuCode'
  | 'productTitle'
  | 'status'
  | 'categories'
  | 'sellingPrice'
  | 'marginPrice';

export type ZoeyPendingInvoiceColumnKey =
  | 'invoice'
  | 'status'
  | 'dueDate'
  | 'invoiceAmt'
  | 'customerName'
  | 'action';

export type ZoeyOrderListColumnKey =
  | 'orderNo'
  | 'skuCount'
  | 'customerName'
  | 'netOrderValue'
  | 'status'
  | 'action';

export type ZoeyPOListColumnKey =
  | 'poNo'
  | 'orderDate'
  | 'skuCount'
  | 'orderedValue'
  | 'action';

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

export type ChatActionSendSchemesColumnKey =
  | 'code'
  | 'codeSelection'
  | 'skuCode'
  | 'status'
  | 'title'
  | 'moq'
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
  | 'sNo'
  | 'title'
  | 'price'
  | 'quantity'
  | 'total'
  | 'action';

export type ChatActionViewOrderEditColumnKey =
  | 'skuCode'
  | 'title'
  | 'moq'
  | 'price'
  | 'quantity'
  | 'total'
  | 'action';

export type ChatActionSendInvoicesColumnKey =
  | 'invoiceNumber'
  | 'coNumber'
  | 'status'
  | 'dueDate'
  | 'invoiceAmount'
  | 'amountPaid'
  | 'paymentId'
  | 'action';

export type ChatActionViewInvoiceColumnKey =
  // | 'skuCode'
  | 'productTitle'
  // | 'batchAndExpiryDate'
  // | 'pts'
  | 'totalAmount'
  | 'discount'
  | 'price'
  // | 'orderedQuantity'
  | 'invoicedQuantity'
  | 'taxAmount'
  | 'invoicedAmount';

export type ChatActionViewPaymentColumnKey =
  | 'invoiceNumber'
  | 'invoiceDate'
  | 'dueDate'
  | 'invoiceAmount'
  | 'amountCleared'
  | 'totalSettled'
  | 'totalPending';

export type ChatActionViewProductsColumnKey =
  | 'productTitle'
  | 'moq'
  | 'margin'
  | 'tax'
  | 'price';

export type ChatActionCreateOrderKey =
  | 'skuCode'
  | 'productTitle'
  | 'price'
  | 'addToCart';

export type ChatActionViewCampaignColumnKey =
  | 'campaignName'
  | 'type'
  | 'view'
  | 'createdDate'
  | 'products'
  | 'status'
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
  | 'accountStatus'
  | 'action';
export type MappingReportColumnKey =
  | 'sellername'
  | 'sellercode'
  | 'buyercode'
  | 'buyername'
  | 'importsource'
  | 'uploadedproductname'
  | 'uploadedproductqty'
  | 'mappedproductname'
  | 'mappedproductqty'
  | 'skucode'
  | 'packing'
  | 'mappingstatus'
  | 'errormessage'
  | 'orderstatus'
  | 'orderid'
  | 'ordernumber'
  | 'uuid'
  | 'mappingendtime'
  | 'mappingstarttime';

export type WabaUserReportColumnKey =
  | 'sNo'
  | 'principal'
  | 'wabaphonenumber'
  | 'wabaId'
  | 'projectId'
  | 'currentVersion'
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
  | 'Ztag'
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
  | 'schemeName'
  | 'status'
  // | 'skuCode'
  | 'schemeTitle'
  // | 'schemeType'
  | 'pts'
  | 'ptr'
  | 'minQty'
  | 'freeQty'
  | 'discount'
  | 'action';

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
  | 'schemeName'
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
  | 'checkBox'
  // | 'slNumber'
  | 'customerSelection'
  | 'customerName'
  // | 'status'
  | 'customerCode'
  | 'segments'
  | 'routes'
  // | 'mobileNumber'
  // | 'numberOfDivisions'
  // | 'dlNumber'
  // | 'groups'
  | 'teamMember'
  | 'action'
  | 'creditLimit'
  | 'outstanding'
  | 'city';
// | 'priceList';
// | 'gstNumber'

export type CfaCustomersColumnKey =
  | 'customerName'
  | 'status'
  | 'customerCode'
  | 'mobileNumber'
  | 'cfaAction'
  // | 'gstNumber'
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
  | 'taskStatus'
  | 'notProcessedRecords';

export type BulkProductColumnKey =
  | 'productImages'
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
  | 'categoryCode'
  | 'action';

export type BulkCustomersColumnKey =
  | 'firmName'
  | 'customerName'
  | 'customerCode'
  | 'mobileNumber'
  | 'email'
  | 'cfa'
  | 'division'
  | 'priceListCode'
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
  | 'priceListCode'
  | 'pinCode'
  | 'state'
  | 'city'
  | 'actions';

export type BulkLedgerCoulmnkey =
  | 'customerCode'
  | 'customerFirmName'
  | 'transactionType'
  | 'transactionDate'
  | 'docNumber'
  | 'docReferenceNumber'
  | 'transactionAmount'
  | 'narration'
  | 'transactionReferenceCode'
  | 'invoiceReferenceNumber'
  | 'clearingDocNumber'
  | 'clearingDate'
  | 'chequeReferenceNumber'
  | 'amountCleared'
  | 'dueDate'
  | 'erpOrderNumber'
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

export type BulkPriceListUploadColumnKey =
  | 'priceListName'
  | 'code'
  | 'sku'
  | 'productName'
  | 'price'
  | 'priceWithMargin';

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

export type CfaOrderDetailsViewColumnKey = CustomerOrderDetailsDefaultColumnKey;

export type CfaOrderDetailsEditColumnKey =
  | CustomerOrderDetailsDefaultColumnKey
  | 'actions';

export type OrderDetailsDefaultColumnKey = CustomerOrderDetailsDefaultColumnKey;

export type PrincipalOrderDetailsViewColumnKey =
  CustomerOrderDetailsDefaultColumnKey;

export type PrincipalOrderDetailsEditColumnKey =
  | CustomerOrderDetailsDefaultColumnKey
  | 'actions';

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

export type CustomerPaymentsColumnKey =
  | 'paymentDate'
  | 'paymentId'
  // | 'typeOfPayment'
  | 'amount'
  | 'status'
  | 'docType';

export type SchedulerColumnKey =
  | 'scheduleName'
  | 'frequency'
  | 'sentToTeamMembers'
  | 'status'
  | 'action';

export type CfaPaymentsColumnKey = CustomerPaymentsColumnKey | 'customerName';

export type PrincipalPaymentsColumnKey = CfaPaymentsColumnKey | 'modeOfPayment';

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
export type CFATrackPODetailsEditKey =
  | CustomerTrackPODetailsColumnKey
  | 'roundedAmount'
  | 'packSize'
  | 'dtProductTitle'
  | 'uploadedQty'
  | 'actions';
export type CFATrackPODetailsViewKey =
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

export type CategoryColumnKey =
  | 'categories'
  | 'code'
  | 'parentCategory'
  | 'products'
  | 'actions';

export type CustomerProductColumnKey =
  | 'skuCodeSelection'
  | 'categories'
  | 'productTitle'
  | 'pts'
  | 'ptr'
  | 'scheme'
  | 'currentStock'
  | 'margin'
  | 'marginPrice'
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

export type ProductsCfaColumnKey = 'cfa' | 'currentStock' | 'divisions' | 'moq';

export type SchemesCfaColumnKey = 'cfa' | 'code';

export type CfaProductColumnKey =
  | 'skuCode'
  | 'status'
  | 'categories'
  | 'productTitle'
  | 'pts'
  | 'ptr'
  | 'scheme'
  | 'margin'
  | 'taxCategory'
  | 'packSize'
  | 'productWithImage';

export type ProductCFATabTabelKey = 'cfaWithImage' | 'moq' | 'stock' | 'action';

export type CfaReportsColumnKey =
  | 'sNo'
  | 'customerName'
  | 'tags'
  | 'skuCode'
  | 'productTitle'
  | 'orderDate'
  | 'orderQty'
  | 'orders'
  | 'orderAmt';

export type PrincipalReportsColumnKey =
  | 'sNo'
  | 'cfa'
  | 'tags'
  | 'skuCode'
  | 'productTitle'
  | 'orderDate'
  | 'orderQty'
  | 'orders'
  | 'orderAmt';

export type CustomerCfaReportColumnKey =
  | 'sNo'
  | 'refOrderNumber'
  | 'orderDate'
  | 'sku'
  | 'productName'
  | 'orderQty'
  | 'orderValue'
  | 'cfaName'
  | 'customerName'
  | 'totalOrderValue'
  | 'totalSku'
  | 'noOfOrders';
// | 'totalOrders'

export type CustomerPerformanceReportColumnKey =
  | 'sNo'
  | 'customerName'
  | 'noOfOrders'
  | 'orderValue'
  | 'noOfInvoices'
  | 'invoicesValue'
  | 'totalPendingInvoices'
  | 'pendingInvoicesValue'
  | 'creditLimit'
  | 'totalOutstandingAmount'
  | 'state'
  | 'district'
  | 'pincode';

export type ProductPerformanceReportColumnKey =
  | 'sNo'
  | 'sku'
  | 'productName'
  | 'category'
  | 'noOfOrders'
  | 'totalQty'
  | 'totalValue'
  | 'avgSellingPrice';

export type OrderDetailsReportsColumnKey =
  | 'sNo'
  | 'orderNumber'
  | 'orderDate'
  | 'orderStatus'
  | 'cfaName'
  | 'customerName'
  | 'salesrepName'
  | 'totalSku'
  | 'totalOrderValue';

export type PaymentReportsColumnKey =
  | 'sNo'
  | 'trasactionDate'
  | 'referenceNumber'
  | 'bankTransactionID'
  | 'paymentMode'
  | 'transactionType'
  | 'transactionValue'
  | 'paymentStatus'
  | 'collectedBy'
  | 'customerName'
  | 'invoiceNumber';
// | 'orderNumber';

export type SalesLeaderboardReportColumnKey =
  | 'sNo'
  | 'salespersonName'
  | 'customers'
  | 'checkIns'
  | 'noOfOrders'
  | 'totalSKU'
  | 'orderValue'
  // | 'invoices'
  | 'totalPaymentsCollected'
  | 'paymentsCollectedByUPI'
  | 'paymentsCollectedByCash'
  | 'paymentsCollectedByCheque';

export type SalesTeamClockInReportColumnKey =
  | 'sNo'
  | 'salesLeaderBoardDate'
  | 'salespersonName'
  | 'clockIns'
  | 'clockOuts'
  | 'customers'
  | 'checkIns'
  | 'noOfOrders'
  | 'totalSKU'
  | 'orderValue'
  // | 'invoices'
  | 'totalPaymentsCollected'
  | 'paymentsCollectedByUPI'
  | 'paymentsCollectedByCash'
  | 'paymentsCollectedByCheque'
  | 'clockInLocation'
  | 'clockOutLocation';

export type SalesTeamCheckInReportColumnKey =
  | 'sNo'
  | 'checkInDate'
  | 'checkInTime'
  | 'checkInStatus'
  | 'customerName'
  | 'salesPersonName'
  | 'noOfOrders'
  | 'checkinTotalPaymentsCollected'
  | 'checkinPaymentCollectedValue'
  | 'checkinPaymentsCollectedByUPI'
  | 'checkinPaymentsCollectedByCash'
  | 'checkinPaymentsCollectedByCheque';

export type CustomerReportsColumnKey = PrincipalReportsColumnKey;

export type InvoiceReportColumnKey =
  | 'sNo'
  | 'customerName'
  | 'invoiceNumber'
  | 'status'
  | 'invoiceDate'
  | 'invoiceValue'
  | 'dueDate'
  | 'orderNumber'
  | 'invoiceOrderValue'
  | 'numberOfSKUs'
  | 'dispatchDocNumber'
  | 'dispacthDate';
// | 'paymentID'
// | 'amountPaid';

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
  | 'productWithImage'
  | 'skuCode'
  | 'status'
  | 'categories'
  | 'productTitle'
  // | 'pts'
  | 'ptr'
  | 'scheme'
  // | 'margin'
  | 'taxCategory'
  | 'marginPrice'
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
  | 'invoiceNumberDate'
  | 'dueDate'
  | 'invoiceAmount'
  | 'status'
  | 'action';
// | 'invoiceNumber'
// | 'invoiceDate'
// | 'status'
// | 'dueDate'
// | 'invoiceAmount'
// | 'amountPaid'
// | 'paymentId'
// | 'action'
// | 'orderNumber'
// | 'coNumber'
// | 'docType';

export type PrincipalInvoiceColumnKey =
  | CustomerInvoiceColumnKey
  | 'customerName'
  | 'reminders'
  | 'engaged';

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

export type SendInvoicedProductsColumnKey =
  | 'sNo'
  | 'skuCode'
  | 'productTitle'
  | 'orderedQty'
  | 'invoiceAmount';

export type CustomFieldsDrawerTabelColumnKey =
  | 'displayName'
  | 'type'
  | 'actions';

export type DynamicSegmentsReportColumnKey =
  | 'sNo'
  | 'segmentsName'
  | 'description'
  | 'totalCustomers'
  | 'rule'
  | 'actions';

export type CustomerSegmentColumnKey =
  | 'sNo'
  | 'customerNameWithAvatar'
  | 'totalOrders'
  | 'totalPayments'
  | 'outstandingAmount'
  | 'totalPaymentsValue'
  | 'totalOrderValue'
  | 'avgOrderValue'
  | 'avgItemsPerOrder'
  | 'totalInvoiceValue'
  | 'avgInvoiceValue'
  | 'dueDate'
  | 'noOfSkus'
  | 'dispatchDocNumber'
  | 'noOrdersSince'
  | 'dispatchDate'
  | 'teamMemberNames';

export type TurnoverInvoiceDetailsColumnKey =
  | 'skuCode'
  | 'productName'
  | 'hsn'
  | 'appliedScheme'
  | 'price'
  | 'qty'
  | 'discountPercentage'
  | 'totalAmount'
  | 'contributionAmount'
  | 'remarks'
  | 'parsingStatus'
  | 'cgst'
  | 'sgst'
  | 'igst'
  | 'uom'
  | 'unit_price_with_tax'
  | 'secondary_discount'
  | 'cumulative_discount'
  | 'discount_amount'
  | 'gst_percentage'
  | 'gst_amount'
  | 'total_amount_with_tax'
  | 'taxable_value'
  | 'header_discount_percentage'
  | 'header_discount_amount';

export type TableKey =
  | 'priceProductListConfig'
  | 'priceProductListConfig2'
  | 'priceListConfig'
  | 'cfaTrackPO'
  | 'customerTrackPO'
  | 'principalOrders'
  | 'customerOrders'
  | 'principalSchemes'
  | 'customerSchemes'
  | 'cfaSchemes'
  | 'customers'
  | 'cfaOrderDetailsView'
  | 'cfaOrderDetailsEdit'
  | 'principalOrderDetailsView'
  | 'principalOrderDetailsEdit'
  | 'customerOrderDetailsView'
  | 'cfaCustomers'
  | 'cfaSelectCustomer'
  | 'chatActionCreateOrder'
  | 'cfaOrders'
  | 'cfaTrackPODetailsEdit'
  | 'cfaTrackPODetailsView'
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
  | 'listCfaConfig'
  | 'bulkCfaUpload'
  | 'bulkLedgerUpload'
  | 'bulkUploadImportsConfig'
  | 'bulkDivisionUpload'
  | 'bulkHeadDivisionUpload'
  | 'bulkPriceListUpload'
  | 'paymentTransaction'
  | 'bulkProductUpload'
  | 'bulkOrderUpload'
  | 'principalUser'
  | 'chatActionCreateInvoice'
  | 'chatActionViewOrder'
  | 'chatActionViewOrderEdit'
  | 'chatActionViewProducts'
  | 'chatActionViewCampaigns'
  | 'chatActionSendInvoices'
  | 'chatActionSendLedger'
  | 'chatActionSendSchemes'
  | 'principalInvoice'
  | 'cfaInvoice'
  | 'customerInvoice'
  | 'ledgerOutstanding'
  | 'workspace'
  | 'chatActionViewInvoice'
  | 'chatActionViewPayment'
  | 'zoeyPendingInvoice'
  | 'principalPayments'
  | 'cfaPayments'
  | 'customerPayments'
  | 'zoeyOrderList'
  | 'zoeyPOList'
  | 'paymentRequest'
  | 'category'
  | 'principalAddProductToOrder'
  | 'mappingReport'
  | 'bulkInvoiceUpload'
  | 'cfaReports'
  | 'customerReports'
  | 'principalReports'
  | 'customerOrderReport'
  | 'cfaOrderReport'
  | 'cfaCustomerOrderReport'
  | 'scheduler'
  | 'orderDetailsReport'
  | 'salesLeaderboardReport'
  | 'customerPerformanceReport'
  | 'productPerformanceReport'
  | 'invoiceReport'
  | 'salesTeamCheckInReport'
  | 'paymentReport'
  | 'wabaUser'
  | 'principalSellerPayments'
  | 'sendInvoicedProducts'
  | 'productCFATableKey'
  | 'credits'
  | 'customFieldsDrawerTableConfig'
  | 'dynamicSegmentsReportConfig'
  | 'customerSegmentsReportConfig'
  | 'productCFATableKey'
  | 'agentAudienceConfig'
  | 'agentKnowledgeConfig'
  | 'turnoverInvoiceDetailsConfig'
  | 'salesTeamClockInReportConfig';

export type BankAccountColumnKey =
  | 'bankName'
  | 'accountNumber'
  | 'accountHolderName'
  | 'ifscCode'
  | 'alias'
  | 'settings';

export type CreditsColumnKey =
  | 'date'
  | 'type'
  | 'count'
  | 'credit'
  | 'debit'
  | 'balance';

export type UPIIdColumnKey =
  | 'UPIId'
  | 'phoneNumber'
  | 'UPIAccountHolderName'
  | 'settings';

export type SupportCustomersColumnKey =
  | 'action'
  | 'customerName'
  | 'customerCode'
  | 'select'
  | 'accountStatus'
  | 'role';

export type SupportUserManageAccessColumnKey =
  | 'access'
  | 'role'
  | 'expiryDate'
  | 'accountStatus'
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
  | 'roleInThread'
  // | 'mobile'
  // | 'status'
  | 'action';

export type CFAListColumnKey =
  | 'cfaName'
  | 'gst'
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

export type PaymentRequestKey =
  | 'invoiceWithDate'
  | 'orderNumber'
  | 'status'
  | 'customerName'
  | 'dueDate'
  | 'invoiceAmount'
  | 'action';

export type AgentAudienceKey =
  | 'checkBox'
  | 'sno'
  | 'customer'
  | 'customerCode'
  | 'routes'
  | 'segments'
  | 'status';

export type AgentKnowledgeKey = 'docName' | 'status' | 'tags' | 'actions';

export interface ColumnConfig {
  name: string;
  field?: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
  icon?: any;
  alignment?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  isHyperlink?: boolean;
  enableGroup?: boolean;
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
    onClick?: any;
    disabled?: boolean;
    iconTextArray?: any[];
  };
  flexDirection?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  permissions?: Array<string>;
  status?: string[];
  paddingLeft?: number;
  size?: number;
  minSize?: number;
}

export interface checkBoxOptionsList {
  text: string;
  disabled?: boolean;
  onClick?: () => void;
  fontColor?: string;
  size?: number;
}
