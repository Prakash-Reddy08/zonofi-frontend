import _ from 'lodash';
import { Strings } from '../constants';
import { colors } from '../styles';
import { OrderStatusEnum } from '@zonofi/seller-rtk-store';

export const getOrderStatus = (status: string) => {
  switch (status) {
    case OrderStatusEnum.ADDING_ITEMS:
      return Strings.DRAFT;
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
    case OrderStatusEnum.SUBMITTED_BY_CFA:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_2:
      return Strings.TO_BE_ACCEPTED;
    case OrderStatusEnum.APPROVED:
    case OrderStatusEnum.APPROVED_BY_CFA:
      return Strings.TO_BE_BILLED;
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
  switch (status) {
    case OrderStatusEnum.ADDING_ITEMS:
      return {
        backgroundColor: colors['lightTheme'].greyOpacity10,
        text: colors['lightTheme'].grey,
      };
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
    case OrderStatusEnum.SUBMITTED:
    case OrderStatusEnum.SUBMITTED_BY_SALES:
    case OrderStatusEnum.SUBMITTED_BY_CFA:
    case OrderStatusEnum.ORDER_SUBMITTED:
      return {
        backgroundColor: '#E5EFFF',
        text: '#34A7E8',
      };
    case OrderStatusEnum.APPROVED:
    case OrderStatusEnum.CONFIRMED:
    case OrderStatusEnum.APPROVED_BY_CFA:
      return {
        backgroundColor: '#CDFAE4',
        text: '#2ABB7F',
      };
    case OrderStatusEnum.DELIVERED:
    case OrderStatusEnum.DISPATCHED:
    case OrderStatusEnum.CANCELLED:
      return {
        backgroundColor: 'rgba(240, 137, 67, 0.1)',
        text: 'rgb(240, 137, 67)',
      };
    case OrderStatusEnum.ORDER_CREATED:
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
    case OrderStatusEnum.TICKET_CREATED:
      return {
        backgroundColor: '#FDF7BC',
        text: '#A26D00',
      };
    case OrderStatusEnum.REJECTED_BY_CFA:
    case OrderStatusEnum.PRODUCT_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_FOUND:
    case OrderStatusEnum.TEMPLATE_NOT_AVAILABLE:
    case OrderStatusEnum.PARSING_FAILED:
      return {
        backgroundColor: '#FFE1D9',
        text: '#DE350B',
      };
    default:
      return {
        backgroundColor: colors['lightTheme'].steelBlueOpacity20,
        text: colors['lightTheme'].steelBlue,
      };
  }
};
