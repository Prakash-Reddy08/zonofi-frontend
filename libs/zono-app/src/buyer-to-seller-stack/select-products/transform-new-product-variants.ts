import { ProductVariantData } from '@zonofi/seller-rtk-store';

export const transformNewProductVariants = (
  productVariants: ProductVariantData[]
) => {
  return (
    productVariants?.map((variant) => ({
      name: variant.product.translations[0]?.name,
      shortName: variant.translations[0]?.shortName,
      shortDescription: variant.translations[0]?.shortDescription,
      sku: variant.sku,
      id: variant.id,
      productId: variant.productId || 0,
      taxCategoryCodes: variant.taxCategory?.code || '',
      packSize: variant.productVariantAttribute?.packSize || 1,
      productVariantId:
        variant.productVariantAttribute?.productVariantId || variant.productId,
      minOrderQty: variant.productVariantAttribute?.minOrderQty || 0,
      maxOrderQty: variant.productVariantAttribute?.maxOrderQty || 0,
      quantity: variant.productVariantAttribute?.quantity || 0,
      MRP: Number(variant.productVariantAttribute?.MRP) / 100,
      PTR: Number(variant.productVariantAttribute?.PTR) / 100,
      manufacturingDate:
        variant.productVariantAttribute?.manufacturingDate || '',
      expiryDate: variant.productVariantAttribute?.expiryDate || '',
      productVariantPrice:
        Number(variant.productVariantPrices[0]?.price) / 100 || 0,
      price: Number(variant?.price) / 100 || 0,
      priceWithTax: variant.priceWithTax || 0,
      expiryBeforeAfter:
        variant.productVariantAttribute?.bestBeforeOrAfter || '',
      expiryPeriod: variant.productVariantAttribute?.bestAfter || '',
      baseUnitOfMeasurement: variant.productVariantAttribute?.baseUom || '',
      quantityMultiplier: variant.productVariantAttribute?.qtyMultiplier || 1,
      sortOrder: variant.sortOrder?.toString() || '',
      shelfLife: variant.productVariantAttribute?.bestAfter || '',
      warrantyInformation:
        variant.productVariantAttribute?.warrentyInformation || '',
      grossWeight: variant.productVariantAttribute?.grossWeight || 0,
      netWeight: variant.productVariantAttribute?.netWeight || 0,
      volume: variant.productVariantAttribute?.volume || 0,
      upcCode: variant.productVariantAttribute?.upcCode || '',
      hsnCode: variant.productVariantAttribute?.hsnCode || '',
      headDivisionCode: '',
      divisionCode: '',
    })) || []
  );
};
