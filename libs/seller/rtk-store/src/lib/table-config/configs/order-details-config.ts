import { ColumnConfig, OrderDetailsColumnKey } from '@zonofi/shared';

export const orderDetailsConfig: Record<OrderDetailsColumnKey, ColumnConfig> = {
  skuCode: {
    name: 'SKU Code',
    field: 'checkboxNavigate',
    isCheckboxField: true,
  },
  productTitle: {
    name: 'Product Title',
  },
  pts: { name: 'PTS', alignment: 'flex-end', sortField: 'pts' },
  orderedQty: {
    name: 'Ordered Qty',
    alignment: 'flex-end',
    sortField: 'orderedQty',
  },
  orderedAmt: {
    name: 'Ordered Amt',
    alignment: 'flex-end',
    sortField: 'orderedAmt',
  },
  offerFree: {
    name: 'Offer/Free',
    alignment: 'flex-end',
    sortField: 'offerFree',
  },
  invoicedItems: {
    name: 'Invoiced Items',
    alignment: 'flex-end',
    sortField: 'invoicedItems',
  },
  invoicedAmt: {
    name: 'Invoiced Amt',
    alignment: 'flex-end',
    sortField: 'invoicedAmt',
  },
  orderSaving: {
    name: 'Order Saving',
    isAdditional: true,
    isVisible: false,
  },
  invoicedValue: {
    name: 'Ivoiced Value',
    isAdditional: true,
    isVisible: false,
  },
  fulfilledOrderQuantity: {
    name: 'Fullfilled Order Quantity',
    isAdditional: true,
    isVisible: false,
  },
  fulFilledOrderValue: {
    name: 'Fullfilled Order Value',
    isAdditional: true,
    isVisible: false,
  },
  bouncedOrderQuantity: {
    name: 'Bounced Order Quantity',
    isAdditional: true,
    isVisible: false,
  },
  bouncedOrderValue: {
    name: 'Bounced Order Value',
    isAdditional: true,
    isVisible: false,
  },
  recommendedOrderValue: {
    name: 'Recommended Order Value',
    isAdditional: true,
    isVisible: false,
  },
  scheme: {
    name: 'Scheme',
    isAdditional: true,
    isVisible: false,
  },
  division: {
    name: 'Division',
    isAdditional: true,
    isVisible: false,
  },
  headerDivision: {
    name: 'Header Division',
    isAdditional: true,
    isVisible: false,
  },
  cfaName: {
    name: 'CFA Name',
    isAdditional: true,
    isVisible: false,
  },
  actualNumberOfPlacedItems: {
    name: 'Actual Number Of Placed Items',
    isAdditional: true,
    isVisible: false,
  },
  actualValueOfPlacedItems: {
    name: 'Actual Value Of Placed Items',
    isAdditional: true,
    isVisible: false,
  },
  numberOfFulfilledItems: {
    name: 'Number Of Fulfilled Items',
    isAdditional: true,
    isVisible: false,
  },
  valueOfFulfilledItems: {
    name: 'Value Of Fulfilled Items',
    isAdditional: true,
    isVisible: false,
  },
  numberOfBouncedItems: {
    name: 'Number Of Bounced Items',
    isAdditional: true,
    isVisible: false,
  },
  valueOfBouncedItems: {
    name: 'Value Of Bounced Items',
    isAdditional: true,
    isVisible: false,
  },
  tax: {
    name: 'Tax',
    isAdditional: true,
    isVisible: false,
  },
};
