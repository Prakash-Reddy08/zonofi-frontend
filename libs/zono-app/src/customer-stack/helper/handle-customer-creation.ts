import {
  ErrorVariants,
  dispatch,
  showToast,
  updateAllSelectedItem,
  updateNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../../constants';
import { InviteUserType } from '../../types';
import { Strings } from '../../locales';

export const handleCustomerCreation = (
  createCustomersAPIResponse: any,
  navigation: any,
  loggedInUserType: string
) => {
  if (createCustomersAPIResponse.isSuccess && createCustomersAPIResponse.data) {
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.USER_CREATED,
        responseStatus: 'Success',
        type: ErrorVariants.SUCCESS,
      })
    );

    if (loggedInUserType === InviteUserType.SALES_LOWER) {
      dispatch(updateNewCustomerData(null));
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.THREAD_SCREEN,
        params: { refetch: true },
      });
    } else {
      dispatch(updateAllSelectedItem({}));
      navigation.navigate(ZONOAPPROUTES.ASSIGN_TEAM_MEMBER_SCREEN, {
        inviteId: createCustomersAPIResponse?.data?.data?.inviteId,
      });
    }
  } else if (
    createCustomersAPIResponse.isError ||
    createCustomersAPIResponse?.error
  ) {
    dispatch(
      showToast({
        canDisplay: true,
        message:
          createCustomersAPIResponse?.error?.data?.message ??
          Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'ERROR',
        type: ErrorVariants.DANGER,
      })
    );
  }
};
