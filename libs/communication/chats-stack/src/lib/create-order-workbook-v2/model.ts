import {
  ActionIntention,
  DiscountType,
  OrderLineFacet,
  OtherAdditionState,
  POLineData,
  SelectedLine,
} from '@zonofi/seller-rtk-store';
import { FooterFocusedAction } from '../chat-action-drawer/drawers/chat-action-create-order/hooks/interface';
import { TypeOptions } from 'react-toastify';
import { Product } from '@zonofi/seller-rtk-store';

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
  facets?: OrderLineFacet[];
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
    customerId: string,
    actionIntention?: ActionIntention,
    priceListId?: string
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
  selectedPriceList: {
    id: string;
    name: string;
  };
  setSelectedPriceList: React.Dispatch<
    React.SetStateAction<{
      id: string;
      name: string;
    }>
  >;
}

export interface CreateOrderContext {
  onClickProduct: (item: Product) => void;
  onSelectProduct: (item: Product) => void;
  onReplaceProduct: (item: Product) => void;
  onDeleteProduct: (selectedProduct: RowItem) => void;
  onApplyDiscount: (
    discount: { discount: number; discountType: 'percent' | 'direct' },
    data: RowItem
  ) => void;
  onChangeQuantity: (
    selectedLine: any,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: any
  ) => void;
  onChangePrice: (
    selectedLine: any,
    qty: number,
    price: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: any
  ) => void;

  openDiscountForRowIndex: number | null;
  setOpenDiscountForRowIndex: (val: number | null) => void;

  listProductsAPIResponse: any;
  addToCartAPIResponse: any;
  replaceUnmappedProductAPIResponse: any;

  searchKey: string;
  setSearchKey: (val: string) => void;

  activeProductItem: number;
  setActiveProductItem: (val: number) => void;

  dropdownRef: React.RefObject<HTMLDivElement>;
  dropdownListItemsRef: React.MutableRefObject<any[]>;

  isUserAllowedToEditPrice: boolean;

  discountRef: any;
  customerId: string | undefined;

  openDropdownForCell: (
    rowIndex: number,
    colId: string,
    anchorEl: HTMLInputElement | null
  ) => void;
  closeDropdown: () => void;

  handleSearchChange: (text: string) => void;

  dropdownState: {
    open: boolean;
    rowIndex: number | null;
    colId: string | null;
    top: number;
    left: number;
  };

  onPriceBlur: (newPrice: number, rowIndex: number) => void;
  onQuantityBlur: (newQty: number, rowIndex: number) => void;

  dropdownLoading: boolean;
  total: number;
  productsList: Product[];

  addingToCart: boolean;
  pvidAddingToCart: number | undefined;
  dataRows: RowItem[];
  fetchProductsFromAPI: () => void;
}
