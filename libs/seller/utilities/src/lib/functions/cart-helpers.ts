import { PoFile, PoOrderDetailsResponse } from "@zonofi/seller-rtk-store";

export const getPOFileDetailsToPOLineData = (poResponse: PoOrderDetailsResponse, poFile: PoFile) => {
    return poResponse.lines?.map(x => ({
      id: x?.poFileLinesId ?? '',
      divisionName: x?.divisionName ?? '',
      proratedLinePrice: x?.proratedLinePrice ?? '',
      proratedLinePriceWithTax: x?.proratedLinePriceWithTax ?? '',
      status: x?.status ?? '',
      orderLineId: x?.orderLineId ?? 1,
      productVariantId: x?.productVariantId ?? '',
      linePrice: x?.linePrice ?? '',
      linePriceWithTax: x?.linePriceWithTax ?? '',
      discountedLinePrice: x?.discountedLinePrice ?? '',
      discountedLinePriceWithTax: x?.discountedLinePriceWithTax ?? '',
      unitPrice: x?.unitPrice ?? '',
      CFA: x.cfa,
      quantity: x.quantity,
      divisionId: x.divisionId,
      orderId: x.orderId ?? 0,
      product: {
        sku: x?.productVariant?.sku ?? '',
        MOQ: x?.MOQ ?? 1,
        description: x?.productVariant?.translations?.[0]?.name ?? '',
        name: x?.productVariant?.translations?.[0]?.name ?? '',
        packSize: x?.packSize ?? 1,
        productVariantId: x.productVariantId ?? 1
      },
      promotionId: '',
      headDivisionId: x.headDivisionId ?? '',
      headDivisionName: x.headDivisionName ?? '',
      refOrderNumber: x.refOrderNumber ?? '',
      CFAId: x.cfaId,
      modeOfOrder: poFile?.importSource ?? 'upload',
      schemeType: '',
      discountedUnitPrice: x?.discountedUnitPrice ?? '',
      taxCategory: x?.taxLines?.[0]?.taxCategory ?? '',
      errorMessage: x.errorMessage ??'' 
    }));
  }
  