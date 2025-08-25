import {
  CreateCustomerRequest,
  ErrorVariants,
  NewCreateCustomerResponse,
  dispatch,
  showToast,
  updateAllSelectedItem,
  updateNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../../constants';
import { InviteUserType } from '../../types';
import { Strings } from '../../locales';
import { isEmpty } from 'lodash';
import { formatAddress, getModifiedErrorMessage } from '../../helpers';

export const handleCustomerCreation = (
  createCustomersAPIResponse: any,
  navigation: any,
  loggedInUserType: string,
  route?: { id: string; name: string },
) => {
  if (createCustomersAPIResponse.isSuccess && createCustomersAPIResponse.data) {
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.USER_CREATED,
        responseStatus: 'Success',
        type: ErrorVariants.SUCCESS,
      }),
    );

    const customerData =
      createCustomersAPIResponse.data as NewCreateCustomerResponse;
    const originalArgs =
      createCustomersAPIResponse.originalArgs as CreateCustomerRequest;

    if (loggedInUserType === InviteUserType.SALES_LOWER) {
      dispatch(updateNewCustomerData(null));
      if (route && isEmpty(originalArgs.cfa)) {
        navigation.navigate(ZONOAPPROUTES.ROUTE_CUSTOMERS_SCREEN, {
          ...route,
          newCustomer: {
            name: customerData.data.customerDetails.companyName,
            address: Object.values(
              customerData.data.customerDetails.physicalAddress || {},
            ).join(','),
          },
        });
      } else {
        navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
          params: {
            newCustomer: {
              name: customerData.data.customerDetails.companyName,
              address: formatAddress(
                customerData.data.customerDetails?.physicalAddress || {},
              ),
              routeName: route?.name,
            },
          },
        });
      }
    } else {
      dispatch(updateAllSelectedItem({}));
      navigation.navigate(ZONOAPPROUTES.ASSIGN_TEAM_MEMBER_SCREEN, {
        inviteId: customerData?.data?.inviteId,
      });
    }
  } else if (
    createCustomersAPIResponse.isError ||
    createCustomersAPIResponse?.error
  ) {
    dispatch(
      showToast({
        canDisplay: true,
        message: getModifiedErrorMessage(
          createCustomersAPIResponse?.error?.data,
        ),
        responseStatus: 'ERROR',
        type: ErrorVariants.DANGER,
      }),
    );
  }
};
