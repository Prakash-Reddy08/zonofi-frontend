import { startCase } from 'lodash';
import { OrderStatusEnum } from '../constants';

export const getOrderStatus = (status: string) => {
  switch (status) {
    case OrderStatusEnum.ADDING_ITEMS:
      return 'Draft';
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
      return 'Yet to be accepted';
    default:
      return startCase(status);
  }
};

export const getOrderStatusStyle = (status: string) => {
  switch (status) {
    case OrderStatusEnum.ADDING_ITEMS:
      return {
        backgroundColor: '#D9D9D9',
        text: '#595959',
      };
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
      return {
        backgroundColor: '#FFEBC2',
        text: '#B57900',
      };
    default:
      return {
        backgroundColor: '#D9D9D9',
        text: '#595959',
      };
  }
};
