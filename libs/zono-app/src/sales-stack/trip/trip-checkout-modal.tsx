import React from 'react';
import { CheckoutModalType } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Strings } from '../../constants';
import {
  CustomerVisitStatus,
  dispatch,
  ErrorVariants,
  getCheckinCustomer,
  getCurrentTrip,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCurrentTrip,
  updateTodayVisitedCustomers,
  useAppSelector,
  useTripCheckoutMutation,
} from '@zonofi/seller-rtk-store';
import { TripWarningModalWrapper } from './trip-warning-modal-wrapper';
interface Props {
  type: CheckoutModalType;
  onSuccess: () => void;
}

export const TripCheckoutModal = React.forwardRef<BottomSheetModal, Props>(
  ({ type, onSuccess }, ref) => {
    const onClose = () => ref?.current?.dismiss();
    //api
    const [checkout, checkoutResponse] = useTripCheckoutMutation();
    //redux-state
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const teamMemberId = useAppSelector(getUserData)?.inviteId;
    const checkinCustomer = useAppSelector(getCheckinCustomer);
    const currentTrip = useAppSelector(getCurrentTrip);

    const onCheckout = () => {
      checkout({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          teamMemberId: teamMemberId || '',
          customer_Id: checkinCustomer?.id || '',
          visitId: currentTrip.visitId!,
        },
      });
    };

    React.useEffect(() => {
      if (checkoutResponse.isSuccess) {
        onSuccess();
        dispatch(updateCurrentTrip({ visitId: '' }));
        dispatch(
          updateTodayVisitedCustomers({
            customerId: selectedPrincipal?.inviteId || '',
            visitStatus: CustomerVisitStatus.CHECKED_OUT,
          })
        );
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CHECKOUT_SUCCESS,
            responseStatus: '',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
      if (checkoutResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message:
              checkoutResponse?.error?.data?.message?.message ||
              Strings.SOMETHING_WENT_WRONG,
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
      }
      onClose();
    }, [checkoutResponse, selectedPrincipal?.inviteId]);

    return (
      <TripWarningModalWrapper
        ref={ref}
        heading={Strings.CHECK_OUT}
        prompt={Strings.CHECKOUT_PROMPT}
        buttonText={Strings.CHECK_OUT}
        onButtonPress={onCheckout}
        isLoading={checkoutResponse.isLoading}
      />
    );
  }
);
