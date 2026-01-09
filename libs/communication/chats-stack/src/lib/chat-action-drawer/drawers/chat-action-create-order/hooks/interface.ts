import { LineInOrder, Promotion } from '@zonofi/seller-rtk-store';

export interface SelectedProduct {
  productVariantId: number;
  minOrderQty: number;
  qty?: number;
  orderId?: number;
  newQty?: number;
  priceListId?: string;
}

export interface FileDetails {
  size: string;
  name: string;
  type: string;
}

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

export enum CheckoutScreenDataTypeEnum {
  CHECKOUT = 'CHECKOUT',
  APPROVE = 'APPROVE',
}

export interface CheckoutScreenData {
  showScreen: boolean;
  orderId: string;
  channelName: string;
  productsQuantity: string;
  type?: CheckoutScreenDataTypeEnum;
}

export enum CurrentPage {
  GROUP_THREADS = 'GROUP_THREADS',
  THREADS = 'THREADS',
  SEARCH_AND_ADD_PRODUCT = 'SEARCH_AND_ADD_PRODUCT',
  CUSTOMERS_PAGE = 'CUSTOMERS_PAGE',
}

export enum FooterFocusedAction {
  ADD_PO_NUMBER = 'ADD_PO_NUMBER',
  MODIFY_PO_NUMBER = 'MODIFY_PO_NUMBER',
  DISCOUNT = 'DISCOUNT',
  DRAFT = 'DRAFT',
  CHECKOUT = 'CHECKOUT',
  CANCEL_SUBMITTED = 'CANCEL_SUBMITTED',
  APPROVE_SUBMITTED = 'APPROVE_SUBMITTED',
}
