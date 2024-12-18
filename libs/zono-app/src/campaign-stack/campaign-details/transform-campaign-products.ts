import { Product } from '@zonofi/seller-rtk-store';

export function transformCampaignProducts(products: Product[]) {
  return products.map((product) => {
    const productVariants = product.productVariants.map((variant) => {
      return {
        name: String(variant.name),
        shortName: String(variant.shortName),
        shortDescription: String(variant.shortDescription),
        sku: String(variant.sku),
        id: Number(variant.id),
        productId: Number(product.id),
        taxCategoryCodes: String(variant.taxCategory?.name),
        packSize: Number(variant.packSize || 0),
        productVariantId: Number(variant.productVariantId),
        minOrderQty: Number(variant.minOrderQty),
        maxOrderQty: Number(variant.maxOrderQty),
        quantity: Number(variant.quantity),
        MRP: Number(variant.MRP || 0) / 100,
        PTR: Number(variant.PTR || 0) / 100,
        manufacturingDate: String(variant.manufacturingDate),
        expiryDate: String(variant.expiryDate),
        productVariantPrice: Number(variant.price || 0) / 100,
        price: Number(variant.price || 0) / 100,
        expiryBeforeAfter: String(variant.bestBeforeOrAfter),
        expiryPeriod: String(variant.bestAfter),
        baseUnitOfMeasurement: String(variant.baseUom),
        quantityMultiplier: Number(variant.qtyMultiplier),
        shelfLife: `${variant.minRemShelfLife} Months`,
        conditions: String(variant.condition),
        warrantyInformation: String(variant.warrentyInformation),
        grossWeight: Number(variant.grossWeight),
        netWeight: Number(variant.netWeight),
        volume: Number(variant.volume),
        cfa: variant.cfas
          ? variant.cfas.map((cfa) => String(cfa.cfaCode)).join(', ')
          : '',
        upcCode: String(variant.upcCode),
        hsnCode: String(variant.hsnCode),
        headDivisionCode: String(variant.division?.[0]?.headDivision?.code),
        divisionCode: String(variant.division?.[0]?.divisionCode),
        assets: variant.assets || [],
      };
    });

    return {
      ...product,
      productVariants,
    };
  });
}
