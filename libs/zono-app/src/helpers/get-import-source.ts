import { Strings } from '../constants';
import { colors } from '../styles';
import {
  LatestOrderCardEnum,
  OrderStatusEnum,
  ReturnStatusEnum,
} from '../types';

export enum FileTypeEnum {
  ORDER = 'Order',
  RETURN = 'Return',
}

export const getImportSource = (importSource: string, type: FileTypeEnum) => {
  let text = '';
  let textColor = '';
  switch (importSource?.toUpperCase()) {
    case LatestOrderCardEnum.UPLOAD:
      text = Strings.UPLOAD;
      textColor = colors['lightTheme'].metallicSunburst;
      break;
    case LatestOrderCardEnum.MANUAL:
      text = Strings.MANUAL;
      textColor = colors['lightTheme'].crayolaBlue;
      break;
    default:
      text = Strings.EMAIL;
      textColor = colors['lightTheme'].crayolaBlue;
  }
  return {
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

export const getReturnStatus = (status: string) => {
  switch (status?.toUpperCase()) {
    case ReturnStatusEnum.SUBMITTED:
      return Strings.SUBMITTED;
    case ReturnStatusEnum.APPROVED:
      return Strings.APPROVED_BY_CFA;
    case ReturnStatusEnum.INREVIEW:
      return Strings.INREVIEW;
    case ReturnStatusEnum.DRAFT:
      return Strings.DRAFT;
    default:
      return status;
  }
};
