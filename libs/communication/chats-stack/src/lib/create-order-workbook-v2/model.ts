import {
  DiscountType,
  OtherAdditionState,
  POLineData,
  SelectedLine,
} from '@zonofi/seller-rtk-store';
import { FooterFocusedAction } from '../chat-action-drawer/drawers/chat-action-create-order/hooks/interface';
import { TypeOptions } from 'react-toastify';

export interface RowItem {
  rowId?: string;
  productTitle: string;
  price: undefined | number;
  qty: number;
  total: undefined | number;
  productVariantId: any;
  orderId?: number;
  isLoading: boolean;
  discountedPrice?: number;
  discount?: number;

  poFileLineId?: string;
  orderLineId?: number;
  poFileId?: string;
  discountType?: 'percent' | 'direct';
  oldQty: number;
  newPrice: number;
  isUnmappedProduct: boolean;
  baseUOM?: string;
  additionalUOM?: string;
  packSize?: number;
}

export interface CreateOrderWorkbookProps {
  callCartAPI: () => void;
  productsInCart: POLineData[];
  cartAPIResponse: any;
  onDelete: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onReplace: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  onReplaceUnMappedProduct: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => void;
  onChangeQuantity: (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onChangePrice: (
    selectedLine: SelectedLine,
    qty: number,
    newPrice: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: any
  ) => void;
  editOrderResponse: any;
  footerRef: React.RefObject<HTMLDivElement>;
  onDeleteUnmapped: (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => void;
  onApplyLineLevelDiscount: (
    discount: number,
    discountType: DiscountType,
    selectedProduct: any
  ) => any;
  onCloseDrawer: () => void;
  triggerFooterKeyboardEvent: boolean;
  footerFocusedAction: FooterFocusedAction | null;
  setTriggerFooterKeyboardEvents: (val: boolean) => void;
  setFooterFocusedAction: (val: FooterFocusedAction | null) => void;
  replaceUnmappedProductAPIResponse: any;
  orderNotes: Record<string, any>;
  setOrderNotes: (val: Record<string, any>) => void;
  shippingAddress: any;
  otherDetails?: OtherAdditionState;
  updateDetails: (key: string, value: string) => void;
  triggerToastMessage: ({
    message,
    type,
  }: {
    message: string;
    type: TypeOptions;
  }) => void;
}
