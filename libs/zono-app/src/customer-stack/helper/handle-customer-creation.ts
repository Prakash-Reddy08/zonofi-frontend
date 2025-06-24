import {
  ErrorVariants,
  dispatch,
  showToast,
  updateAllSelectedItem,
  updateNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { InviteUserType } from '../../types';

export const handleCustomerCreation = (
  createCustomersAPIResponse: any,
  navigation: any,
  loggedInUserType: string,
  onCustomerSuccess?: () => void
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
      onCustomerSuccess?.();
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
