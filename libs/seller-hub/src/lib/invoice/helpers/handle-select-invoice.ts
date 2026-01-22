import {
  Invoice,
  Payment,
  dispatch,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';

export const handleSelectAll = (data: Invoice[] | Payment[]) => {
  if (data && data?.length > 0) dispatch(updateSelectedItemsMap(data));
};
