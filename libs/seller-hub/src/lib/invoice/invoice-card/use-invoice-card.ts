import { useState } from 'react';
import {
  dispatch,
  Invoice,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';

export const useInvoiceCard = (
  invoiceItem: Invoice,
  setSelectInvoice: (val: boolean) => void,
) => {
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  const handleStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.preventDefault();

    const timer = setTimeout(() => {
      setSelectInvoice(true);
      dispatch(updateSelectedItemsMap(invoiceItem));
      clearTimeout(timer);
    }, 1000);

    setPressTimer(timer);
  };

  const handleEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
  };
  return {
    handleStart,
    handleEnd,
  };
};
