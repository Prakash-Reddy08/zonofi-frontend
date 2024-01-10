import _ from 'lodash';
import { Strings } from '../constants';
import { colors } from '../styles';
import { OrderStatusEnum } from '../types';

export const getOrderStatus = (status: string) => {
  console.log(status, 'STATUS');
  switch (status?.toUpperCase()) {
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
      return Strings.SUBMITTED;
    case OrderStatusEnum.SUBMITTED_BY_CFA:
      return Strings.SUBMITTED_BY_CFA;
    case OrderStatusEnum.APPROVED:
      return Strings.ACKNOWLEDGED_BY_CFA;
    case OrderStatusEnum.APPROVED_BY_CFA:
      return Strings.ACKNOWLEDGED_BY_CFA;
    case OrderStatusEnum.ORDER_SUBMITTED:
      return Strings.ORDER_SUBMITTED;
    case OrderStatusEnum.ORDER_CREATED:
      return Strings.ORDER_CREATED;
    case OrderStatusEnum.REJECTED_BY_CFA:
      return Strings.REJECTED_BY_CFA;
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
      return Strings.PRODUCT_NOT_FOUND;
    case OrderStatusEnum.TEMPLATE_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_AVAILABLE:
    case OrderStatusEnum.PARSING_FAILED:
      return Strings.TEMPLATE_NOT_FOUND;
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
      return Strings.WAITING_FOR_CONFIRMATION;
    case OrderStatusEnum.TICKET_CREATED:
      return Strings.TICKET_CREATED;
    default:
      return _.startCase(status);
  }
};

export const getOrderStyle = (status: string) => {
  switch (status?.toUpperCase()) {
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
    case OrderStatusEnum.SUBMITTED_BY_CFA:
    case OrderStatusEnum.APPROVED:
    case OrderStatusEnum.CONFIRMED:
    case OrderStatusEnum.APPROVED_BY_CFA:
    case OrderStatusEnum.ORDER_SUBMITTED:
      return {
        backgroundColor: colors['lightTheme'].mediumAquamarineOpacity10,
        text: colors['lightTheme'].munsellGreen,
      };
    case OrderStatusEnum.ORDER_CREATED:
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
    case OrderStatusEnum.TICKET_CREATED:
      return {
        backgroundColor: colors['lightTheme'].tangerineOpacity10,
        text: colors['lightTheme'].tangerine,
      };
    case OrderStatusEnum.REJECTED_BY_CFA:
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_AVAILABLE:
    case OrderStatusEnum.PARSING_FAILED:
      return {
        backgroundColor: colors['lightTheme'].cherryRedOpacity10,
        text: colors['lightTheme'].cherryRed,
      };
    default:
      return {
        backgroundColor: colors['lightTheme'].steelBlueOpacity20,
        text: colors['lightTheme'].steelBlue,
      };
  }
};
