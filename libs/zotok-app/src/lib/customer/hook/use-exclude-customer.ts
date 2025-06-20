import { useEffect } from 'react';
import {
  getSelectedItemIds,
  useAppSelector,
  useExludeActiveCustomerMutation,
  updateSelectedItemIds,
  clearSelectedItemIds,
  showToast,
  ErrorVariants,
  dispatch,
  ActiveCustomer,
} from '@zonofi/zono-money-store';
import { SELLER_WEBAPP_ROUTES } from '../../constants';
import { useNavigate } from 'react-router-dom';

const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const useExcludeCustomers = (refetchCustomers: () => void) => {
  const navigate = useNavigate();

  const excludedCustomerIds = useAppSelector(getSelectedItemIds);
  const [updateExcludeCustomers, updateExcludeCustomersResponse] =
    useExludeActiveCustomerMutation();

  const onExcludedCustomerPress = () => {
    updateExcludeCustomers({
      sellerWorkspaceId,
      exclude: true,
      inviteIds: excludedCustomerIds,
    });
  };

  useEffect(() => {
    return () => {
      dispatch(clearSelectedItemIds());
    };
  }, []);

  useEffect(() => {
    if (updateExcludeCustomersResponse.isSuccess) {
      dispatch(
        showToast({
          message: `${excludedCustomerIds.length} Customer Excluded`,
          type: ErrorVariants.SUCCESS,
          canDisplay: false,
          responseStatus: 'Success',
        })
      );
      refetchCustomers();
      dispatch(clearSelectedItemIds());
    } else if (updateExcludeCustomersResponse.isError) {
      dispatch(
        showToast({
          message: 'Error Occurred',
          type: ErrorVariants.DANGER,
          canDisplay: false,
          responseStatus: 'Danger',
        })
      );
    }
  }, [updateExcludeCustomersResponse]);

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.inviteId}`);
  };

  return {
    excludedCustomerIds,
    onExcludedCustomerPress,
    isExcludeLoading: updateExcludeCustomersResponse.isLoading,
    onCustomerCheckBox: (customer: ActiveCustomer) =>
      dispatch(updateSelectedItemIds(customer.inviteId)),
    onCustomerItemPress,
  };
};
