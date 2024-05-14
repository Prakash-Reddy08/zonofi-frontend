import { OrderStatusEnum } from '@zonofi/seller-rtk-store';

export const getOrderCardVariant = (status: string) => {
  switch (status) {
    case OrderStatusEnum.ADDING_ITEMS:
    case OrderStatusEnum.CREATED:
      return 'addingItems';
    case OrderStatusEnum.SUBMITTED_BY_CUSTOMER:
      return 'submitted';
    case OrderStatusEnum.APPROVED:
      return 'approved';
    case OrderStatusEnum.WAITING_FOR_CONFIRMATION:
      return 'waitingForCNF';
    case OrderStatusEnum.CONFIRMED:
      return 'confirmed';
    case OrderStatusEnum.BILLED:
      return 'billed';
    default:
      return status;
  }
};
