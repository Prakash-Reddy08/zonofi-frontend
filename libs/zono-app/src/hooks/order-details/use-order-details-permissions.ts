import {
  OrderedUserType,
  OrderStatusEnum,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { useGetIsUserPermitted } from '../get-is-user-permitted';

interface OrderDetailsPermissionsParams {
  orderStatus: OrderStatusEnum;
  userType: OrderedUserType;
}
export const useOrderDetailsPermissions = ({
  orderStatus,
  userType,
}: OrderDetailsPermissionsParams) => {
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const isUserAllowedToEditOrder = useGetIsUserPermitted(['order_write']);
  const isUserAllowedToAcceptOrder = useGetIsUserPermitted([
    'sales_order_accept',
  ]);

  const allowEdit = React.useMemo(() => {
    if (isDistributor) {
      return (
        ([OrderStatusEnum.ADDING_ITEMS] as string[]).includes(orderStatus) ||
        (([OrderStatusEnum.SUBMITTED_2] as string[]).includes(orderStatus) &&
          (userType === OrderedUserType.CUSTOMER ||
            userType === OrderedUserType.CUSTOMER_2 ||
            userType === OrderedUserType.SALES))
      );
    }
    if (
      [OrderStatusEnum.ADDING_ITEMS, OrderStatusEnum.SUBMITTED_2].includes(
        orderStatus as OrderStatusEnum
      )
    ) {
      return isUserAllowedToEditOrder;
    }

    return false;
  }, [isDistributor, orderStatus, userType, isUserAllowedToEditOrder]);

  const isSubmitOrder = React.useMemo(
    () =>
      (!isDistributor ||
        userType === OrderedUserType.CUSTOMER ||
        userType === OrderedUserType.CUSTOMER_2) &&
      !isUserAllowedToAcceptOrder &&
      isUserAllowedToEditOrder &&
      orderStatus === OrderStatusEnum.ADDING_ITEMS,
    [
      orderStatus,
      userType,
      isDistributor,
      isUserAllowedToEditOrder,
      isUserAllowedToAcceptOrder,
    ]
  );

  const isAcceptOrder = React.useMemo(
    () =>
      !isDistributor &&
      isUserAllowedToAcceptOrder &&
      [OrderStatusEnum.ADDING_ITEMS, OrderStatusEnum.SUBMITTED_2].includes(
        orderStatus
      ),
    [orderStatus, isDistributor, isUserAllowedToAcceptOrder]
  );

  const isCancelOrder = React.useMemo(() => {
    if (isDistributor) {
      if (
        userType !== OrderedUserType.CUSTOMER &&
        userType !== OrderedUserType.CUSTOMER_2 &&
        orderStatus
          ?.toLowerCase()
          ?.includes(OrderStatusEnum.SUBMITTED.toLowerCase())
      ) {
        return true;
      }
    } else if (
      orderStatus
        ?.toLowerCase()
        ?.includes(OrderStatusEnum.SUBMITTED.toLowerCase()) ||
      orderStatus
        ?.toLowerCase()
        ?.includes(OrderStatusEnum.APPROVED.toLowerCase())
    ) {
      return isUserAllowedToEditOrder;
    }

    return false;
  }, [isDistributor, isUserAllowedToEditOrder, orderStatus, userType]);

  return { allowEdit, isSubmitOrder, isAcceptOrder, isCancelOrder };
};
