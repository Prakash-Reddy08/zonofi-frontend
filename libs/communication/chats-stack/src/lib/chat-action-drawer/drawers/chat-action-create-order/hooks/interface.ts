import { LineInOrder, Promotion } from '@zonofi/seller-rtk-store';

export interface SelectedProduct {
  productVariantId: number;
  minOrderQty: number;
  qty?: number;
  orderId?: number;
  newQty?: number;
}

export interface UploadedDetails {
  uploadedBy: string;
  uploadedDate: string;
}
export interface ReferenceImage {
  fileDetails: FileDetails;
  uploadedDetails?: UploadedDetails;
  file: File | undefined;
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

export interface CheckoutScreenData {
  showScreen: boolean;
  orderId: string;
  channelName: string;
  productsQuantity: string;
}

export enum CurrentPage {
  THREADS = 'THREADS',
  SEARCH_AND_ADD_PRODUCT = 'SEARCH_AND_ADD_PRODUCT',
  CUSTOMERS_PAGE = 'CUSTOMERS_PAGE',
}
