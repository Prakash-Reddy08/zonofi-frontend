import { useCallback } from 'react';

export function usePaymentInvoices({
  selectedInvoiceItems,
  dispatch,
  updateSelectedItemsMap,
  clearSelectedItemsMap,
}: any) {
  const onDeleteInvoice = useCallback(
    (item: any) => {
      dispatch(updateSelectedItemsMap(item));
    },
    [dispatch, updateSelectedItemsMap]
  );

  const clearInvoices = useCallback(() => {
    dispatch(clearSelectedItemsMap());
  }, [dispatch, clearSelectedItemsMap]);

  return {
    selectedInvoiceItems,
    onDeleteInvoice,
    clearInvoices,
  };
}
