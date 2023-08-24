import { Strings } from '../constants';
import { colors } from '../styles';
import { LatestOrderCardEnum, OrderStatusEnum } from '../types';

export enum FileTypeEnum {
  ORDER = 'Order',
  RETURN = 'Return',
}

export const getImportSource = (importSource: string, type: FileTypeEnum) => {
  let text = '';
  let textColor = '';
  let backgroundColor = '';
  switch (importSource?.toUpperCase()) {
    case LatestOrderCardEnum.UPLOAD:
      text = Strings.UPLOAD;
      textColor = colors['lightTheme'].metallicSunburst;
      backgroundColor = colors['lightTheme'].metallicSunburstOpacity20;
      break;
    case LatestOrderCardEnum.EMAIL:
      text = Strings.EMAIL;
      textColor = colors['lightTheme'].milkChocolate;
      backgroundColor = colors['lightTheme'].milkChocolateOpacity20;
      break;
    default:
      text = Strings.MANUAL;
      textColor = colors['lightTheme'].crayolaBlue;
      backgroundColor = colors['lightTheme'].azureishWhite;
  }
  return {
    backgroundColor: backgroundColor,
    color: textColor,
    text: `${text} ${type}`,
  };
};

export const getOrderStatus = (status: string) => {
  switch (status?.toUpperCase()) {
    case OrderStatusEnum.SUBMITTEDBYCUSTOMER:
      return Strings.SUBMITTED;
    case OrderStatusEnum.APPROVED:
      return Strings.APPROVED_BY_CFA;
    default:
      return status;
  }
};
