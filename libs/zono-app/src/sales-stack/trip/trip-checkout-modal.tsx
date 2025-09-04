import React from 'react';
import { CheckoutModalType } from '../../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  ErrorVariants,
  getCurrentTrip,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  updateOngoingTrip,
  useAppSelector,
  useTripCheckoutMutation,
} from '@zonofi/seller-rtk-store';
import { TripWarningModalWrapper } from './trip-warning-modal-wrapper';
import { Strings } from '../../locales';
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
    const tripDetails = useAppSelector(getCurrentTrip);
    const visitId = tripDetails?.visitId;
    const customerId = tripDetails?.activeCustomer?.id;

    const onCheckout = () => {
      if (visitId) {
        checkout({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          body: {
            teamMemberId: teamMemberId || '',
            customer_Id: customerId || '',
            visitId: visitId,
          },
        });
      }
    };

    React.useEffect(() => {
      if (
        checkoutResponse.isSuccess &&
        checkoutResponse.data.customerId === customerId
      ) {
        dispatch(
          updateOngoingTrip({ visitId: null, activeCustomer: undefined }),
        );
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.CHECKOUT_SUCCESS,
            responseStatus: '',
            type: ErrorVariants.SUCCESS,
          }),
        );
        setTimeout(onSuccess, 1000);
        checkoutResponse.reset();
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
          }),
        );
        checkoutResponse.reset();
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
  },
);
