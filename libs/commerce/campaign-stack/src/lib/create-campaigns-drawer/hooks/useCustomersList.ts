import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import { SHARED_SVGS } from '@zonofi/shared';

export const useCustomersList = () => {
  const checkboxData = {
    checkboxIcon: true
      ? true
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.Neutral
      : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {},
  };
  const columns = useReactTableCell(
    customersList,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  return {
    columns,
  };
};
