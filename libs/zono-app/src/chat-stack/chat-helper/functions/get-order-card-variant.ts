import { OrderStatus } from '@zonofi/zono-app';

export const getOrderCardVariant = (status: string) => {
  switch (status) {
    case OrderStatus.ADDING_ITEMS:
    case OrderStatus.CREATED:
      return 'addingItems';
    case OrderStatus.SUBMITTED_BY_CUSTOMER:
      return 'submitted';
    case OrderStatus.APPROVED:
      return 'approved';
    case OrderStatus.WAITING_FOR_CONFIRMATION:
      return 'waitingForCNF';
    case OrderStatus.CONFIRMED:
      return 'confirmed';
    case OrderStatus.BILLED:
      return 'billed';
    default:
      return status;
  }
};
