import { ValidationRule } from '@zonofi/common';
import { InputKeyboardType } from './enum';
import { CheckoutNotes, ShippingAddress } from '@zonofi/zono-money-store';

export interface PaymentErrorBottomSheetModalRef {
  showBottomSheetModal: () => void;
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

export interface OrderData {
  skuCount: string;
  discount: number;
  tax: number;
  total: number;
  totalWithTax: number;
  invoiceNumber: string;
  invoiceValue: number;
  createdDate: string;
  lines: OrderDataLine[];
  importSource: string;
  poFileId: string;
  status: string;
  orderNumber?: string;
  customerId: string;
  customerName: string;
  notifyToBuyer: boolean;
  showPrice: boolean;
  poNumber: string;
  userType: string;
  totalQuantity: number;
  poFileIds?: string[];
  facets?: {
    facetName: string;
    facetValue: string;
    facetValueCode: string;
  }[];
  notes?: CheckoutNotes;
  shippingAddress?: ShippingAddress;
  billingAddress?: ShippingAddress;
}

export interface OrderDataLine {
  sequence: string | number;
  orderId: number;
  orderLineId?: number;
  poFileLineId?: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  newPrice: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
  isEdited: boolean;
  uploadedProductName?: string;
  uploadedQty?: number;
  uploadedQuantity?: number;
  packSize?: number;
  promotionNames: Array<string>;
  discountedPrice: number;
  discountedTotal: number;
  promotionIds: number[];
  discountType?: DiscountType;
  discount?: number;
  tax?: number;
  taxCategory?: string;
  moqError?: boolean;
  productImage?: string;
  isLoading?: boolean;
  isDeleting?: boolean;
  facets?: {
    facetName: string;
    facetValue: string;
    facetValueCode: string;
  }[];
}
export interface FallBackScreenProps {
  image: string;
  message: string;
  description: string;
  buttonName?: string;
  onButtonClick?: () => void;
  contentStyle?: React.CSSProperties;
}

export type DiscountType = 'percent' | 'direct';
