import { ComOrderDataLine, POLineData } from '@zonofi/seller-rtk-store';

export const mapPoLineDataToComOrderDataLine = (
  line: POLineData
): ComOrderDataLine => {
  return {
    sequence: '',
    skuCode: line.product?.sku || '-',
    title: line.product?.name || line.product?.description || '',
    moq: line.product?.MOQ || 1,
    quantity: line.quantity,
    price: Number(line.unitPrice),
    newPrice: Number(line.discountedLinePrice),
    total: Number(line.linePriceWithTax),
    orderId: line.orderId,
    orderLineId: line.orderLineId,
    poFileLineId: line.id,
    newQty: line.quantity,
    productVariantId: line.productVariantId || line.product?.productVariantId,
    deleted: false,
    isEdited: false,
    discountedPrice: Number(line.discountedUnitPrice),
    discountedTotal: Number(line.discountedLinePriceWithTax),
    promotionIds: [line.promotionId],
    packSize: line.product?.packSize,
    promotionNames: [line.promotionName],
    uploadedProductName: line.product?.name || line.product?.description || '',
    uploadedQuantity: line.uploadedQty,
    lineDiscount: line.lineDiscount,
    lineTax: (
      Number(line?.linePriceWithTax) - Number(line?.linePrice)
    ).toString(),
    linePrice: line.linePrice,
    cfaId: line.CFAId,
    assetUrl: line?.assetUrl,
  };
};
