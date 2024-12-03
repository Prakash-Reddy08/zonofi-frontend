import { CampaignDetailsV2ProductVariant } from '@zonofi/seller-rtk-store';

export function transformProductVariants(
  productVariants: CampaignDetailsV2ProductVariant[]
) {
  return productVariants?.map((variant) => ({
    sku: variant.parentSku,
    id: variant.id,
    price: variant.productVariants?.[0]?.price,
    PTR: variant.productVariants?.[0]?.PTR,
    maxOrderQty: variant.productVariants?.[0]?.maxOrderQty,
    minOrderQty: variant.productVariants?.[0]?.minOrderQty,
    MRP: variant.productVariants?.[0]?.MRP,
    name: variant.productVariants?.[0]?.name,
    shortDescription: variant.productVariants?.[0]?.shortDescription,
    shortName: variant.productVariants?.[0]?.shortName,
    productVariantId: variant.productVariants?.[0]?.productVariantId,
    packSize: variant.productVariants?.[0]?.packSize,
    createdDate: variant.productVariants?.[0]?.manufacturingDate,
    expiryDate: variant.productVariants?.[0]?.expiryDate,
    promotions: variant.productVariants?.[0]?.promotions?.map((promotion) => ({
      id: promotion.id,
      name: promotion.name,
      promotionType: promotion.promotionType,
      promotionCode: promotion.promotionCode,
      enabled: promotion.enabled,
      startsAt: promotion.startsAt ? promotion.startsAt.toString() : '',
      endsAt: promotion.endsAt ? promotion.endsAt.toString() : '',
      productVariantId: promotion.productVariantId,
      discount: promotion.discount,
      discountType: promotion.discountType || '',
      minQtyASC: promotion.minQtyASC,
      freeQtyASC: promotion.freeQtyASC,
      promotion: promotion.promotion,
    })),
    assets: [],
  }));
}
