import { useReactTableCell } from '@zonofi/seller-utilities';
import { productList } from '../configs/products';
import { SHARED_SVGS } from '@zonofi/shared';

export const useProductsList = () => {
  const checkboxData = {
    checkboxIcon: true
      ?  true
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.Neutral
      : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {},
  };
  const columns = useReactTableCell(
    productList,
    () => {},
    '',
    () => {},
    '',
    ()=>{},
    checkboxData
  );

  return {
    columns,
  };
};
