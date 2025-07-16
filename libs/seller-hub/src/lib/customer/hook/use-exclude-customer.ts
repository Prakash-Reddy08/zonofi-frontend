import { useEffect } from 'react';
import {
  useExludeActiveCustomerMutation,
  showToast,
  ErrorVariants,
  dispatch,
  updateSelectedItemIds,
  clearSelectedItemIds,
  ActiveCustomer,
  useAppSelector,
  getSellerWorkspaceId,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { SELLER_WEBAPP_ROUTES } from '../../constants';

interface UseExcludeCustomersOptions {
  inviteIds: string[];
  exclude: boolean;
  refetchCustomers?: () => void;
  onSuccessCall?: () => void;
  onErrorCall?: () => void;
  successMessage?: string;
  errorMessage?: string;
}

export const useExcludeCustomers = ({
  inviteIds,
  exclude,
  refetchCustomers,
  onSuccessCall,
  onErrorCall,
  successMessage = 'Customer(s) updated successfully',
  errorMessage = 'Error Occurred',
}: UseExcludeCustomersOptions) => {
  const navigate = useNavigate();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);

  const [updateExcludeCustomers, updateExcludeCustomersResponse] =
    useExludeActiveCustomerMutation();

  const onExcludedCustomerPress = () => {
    updateExcludeCustomers({
      sellerWorkspaceId,
      exclude,
      inviteIds,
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
          message: successMessage,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      refetchCustomers?.();
      onSuccessCall?.();
    } else if (updateExcludeCustomersResponse.isError) {
      dispatch(
        showToast({
          message: errorMessage,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Danger',
        })
      );
      onErrorCall?.();
    }
  }, [updateExcludeCustomersResponse]);

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.inviteId}`);
  };

  return {
    onExcludedCustomerPress,
    isExcludeLoading: updateExcludeCustomersResponse.isLoading,
    onCustomerCheckBox: (customer: ActiveCustomer) =>
      dispatch(updateSelectedItemIds(customer.inviteId)),
    onCustomerItemPress,
  };
};
