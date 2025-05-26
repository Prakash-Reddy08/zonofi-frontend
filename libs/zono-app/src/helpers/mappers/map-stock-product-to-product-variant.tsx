import { ProductVariants, StockProductItem } from '@zonofi/seller-rtk-store';

export const mapStockProductToProductVariant = (
  item: StockProductItem
): ProductVariants => {
  return {
    id: item?.variantProductId,
    productVariantId: item?.variantProductId,
    name: item?.productName,
    quantity: item?.quantity?.toString(),
    price: Number(item?.price),
    sku: '',
    minOrderQty: item?.quantity,
    assets: item.assets || [],
    promotions: item.promotions || [],
    categories: item.categories || [],
    enabled: item?.enabled,
  };
};
