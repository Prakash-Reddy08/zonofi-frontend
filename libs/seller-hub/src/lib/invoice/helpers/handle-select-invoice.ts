import {
  Invoice,
  dispatch,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
export const handleSelectAll = (invoiceData: Invoice[]) => {
  if (invoiceData && invoiceData?.length > 0)
    dispatch(updateSelectedItemsMap(invoiceData));
};
