import { ProductVariants } from '@zonofi/seller-rtk-store';

export const transformProducts = (products: ProductVariants[]) => {
  return (
    products?.map((product) => ({
      name: product.name || '',
      shortName: product.shortName || '',
      shortDescription: product.shortDescription || '',
      sku: product.sku || '',
      id: product.id || 0,
      productId: product.productId || 0,
      taxCategoryCodes: product.taxCategory?.name || '',
      packSize: product.packSize || 1,
      productVariantId: product.productVariantId || product.productId || 0,
      minOrderQty: product.minOrderQty || 0,
      maxOrderQty: product.maxOrderQty || 0,
      quantity: Number(product.quantity) || 0,
      MRP: Number(product.MRP) / 100 || 0,
      PTR: Number(product.PTR) / 100 || 0,
      manufacturingDate: product.manufacturingDate || '',
      expiryDate: product.expiryDate || '',
      productVariantPrice: Number(product.price) / 100 || 0,
      price: Number(product.price) / 100 || 0,
      expiryBeforeAfter: product.bestBeforeOrAfter || '',
      expiryPeriod: product.bestAfter || '',
      baseUnitOfMeasurement: product.baseUom || '',
      quantityMultiplier: product.qtyMultiplier || 1,
      sortOrder: product.sortOrder?.toString() || '',
      shelfLife: product.bestAfter || '',
      warrantyInformation: product.warrentyInformation || '',
      grossWeight: product.grossWeight || 0,
      netWeight: product.netWeight || 0,
      volume: product.volume || 0,
      upcCode: product.upcCode || '',
      hsnCode: product.hsnCode || '',
      headDivisionCode: product.division?.[0]?.headDivision?.code || '',
      divisionCode: product.division?.[0]?.divisionCode || '',
      assets: product.assets || [],
    })) || []
  );
};
