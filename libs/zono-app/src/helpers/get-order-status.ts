import { Strings } from '../constants';
import { OrderStatusEnum } from '../types';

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
