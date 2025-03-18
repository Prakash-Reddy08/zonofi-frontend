import {
  ErrorVariants,
  dispatch,
  hideToast,
  showToast,
  updateAllSelectedItem,
  updateNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { InviteUserType } from '../../types';

export const handleCustomerCreation = (
  createCustomersAPIResponse: any,
  navigation: any,
  loggedInUserType: string
) => {
  if (
    (createCustomersAPIResponse.data &&
      createCustomersAPIResponse?.data?.createdCustomers?.length) ||
    createCustomersAPIResponse?.data?.updatedCustomers?.length
  ) {
    const isNewUser =
      createCustomersAPIResponse?.data?.createdCustomers?.length;
    dispatch(
      showToast({
        canDisplay: true,
        message: isNewUser ? Strings.USER_CREATED : Strings.USER_UPDATED,
        responseStatus: 'Success',
        type: ErrorVariants.SUCCESS,
      })
    );
    setTimeout(() => {
      if (loggedInUserType === InviteUserType.SALES_LOWER) {
        dispatch(updateNewCustomerData(null));
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        });
      } else {
        dispatch(updateAllSelectedItem({}));
        navigation.navigate(ZONOAPPROUTES.ASSIGN_TEAM_MEMBER_SCREEN, {
          inviteId: isNewUser
            ? createCustomersAPIResponse?.data?.createdCustomers?.[0]?.inviteId
            : createCustomersAPIResponse?.data?.updatedCustomers?.[0]?.inviteId,
        });
      }
      dispatch(hideToast());
    }, 1000);
  } else if (
    createCustomersAPIResponse?.data?.errors ||
    createCustomersAPIResponse.isError
  ) {
    dispatch(
      showToast({
        canDisplay: true,
        message:
          createCustomersAPIResponse.data?.errors?.[0]?.message ??
          createCustomersAPIResponse.data?.message ??
          Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'ERROR',
        type: ErrorVariants.DANGER,
      })
    );
    setTimeout(() => {
      dispatch(hideToast());
    }, 1000);
  }
};
