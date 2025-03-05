export interface RowItem {
  productTitle: string;
  price: undefined | number;
  qty: number;
  total: undefined | number;
  productVariantId: any;
  orderId: number;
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
}
