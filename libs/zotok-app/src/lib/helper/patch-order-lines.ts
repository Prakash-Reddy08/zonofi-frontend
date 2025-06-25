import {
  OrderLine,
  POLine,
  PoOrderDetailsResponse,
} from '@zonofi/zono-money-store';

export const patchOrderLines = (
  responseData: any,
  setData: React.Dispatch<
    React.SetStateAction<PoOrderDetailsResponse | undefined>
  >
) => {
  if (responseData?.orderLines && responseData?.order) {
    setData((prevData) => {
      if (!prevData) return prevData;

      const updatedOrder = responseData.order;

      return {
        ...prevData,
        total: updatedOrder.total ?? prevData.total,
        skuCount: updatedOrder.skuCount ?? prevData.skuCount,
        refOrderNumber: updatedOrder.refOrderNumber ?? prevData.refOrderNumber,
        lines: updateOrderLine(prevData.lines, responseData.orderLines),
      };
    });
  }
};

const updateOrderLine = (
  existingLines: POLine[],
  updatedOrderLines: OrderLine[]
): POLine[] => {
  return existingLines.map((line) => {
    const matched = updatedOrderLines.find(
      (updated) => updated.productVariantId === line.productVariantId
    );

    if (matched) {
      return {
        ...line,
        unitPrice: matched.unitPrice ?? line.unitPrice,
        quantity: matched.quantity ?? line.quantity,
      };
    }

    return line;
  });
};
