export interface RowItem {
  productTitle: string;
  price: undefined | number;
  qty: number;
  total: undefined | number;
  productVariantId: any;
  orderId: number;
  isLoading: boolean;
  discountedPrice?: number;
  isPercentageDiscount?: boolean;
  discount?: number;

  poFileLineId?: string;
  orderLineId?: number;
  poFileId?: string;
}
