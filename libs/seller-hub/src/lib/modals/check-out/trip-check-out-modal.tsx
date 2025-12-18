import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './trip-check-out-modal.scss';
import { SVGS } from '../../assets';
import { CommonButton } from '../../components';
import {
  addOfflineEvents,
  dispatch,
  ErrorVariants,
  getCheckInInfo,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCheckInInfo,
  useAppSelector,
  useTripCheckoutMutation,
} from '@zonofi/zono-money-store';
import { useEffect } from 'react';
import { useNetworkContext } from '../../network';

interface TripCheckOutModalProps {
  open: boolean;
  onClose: () => void;
  customerId: string;
}

export const TripCheckOutModal: React.FC<TripCheckOutModalProps> = ({
  open,
  onClose,
  customerId,
}) => {
  const { networkStatus: isOnline } = useNetworkContext();
  const checkInInfo = useAppSelector(getCheckInInfo);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [checkoutApi, checkoutApiResponse] = useTripCheckoutMutation();

  const onCheckOutPress = () => {
    if (checkInInfo?.checkInId) {
      checkoutApi({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          teamMemberId: userData?.inviteId || '',
          customer_Id: customerId || '',
          visitId: checkInInfo?.checkInId,
        },
      });
    }
  };

  useEffect(() => {
    if (
      checkoutApiResponse.isSuccess &&
      checkoutApiResponse.data?.customerId === customerId
    ) {
      onCheckOutSuccess();
    } else if (checkoutApiResponse.isError) {
      const err = checkoutApiResponse?.error as unknown;

      const errorMessage =
        typeof err === 'object' &&
        err !== null &&
        'data' in err &&
        typeof (err as any).data?.message?.message === 'string' &&
        (err as any).data.message.message;

      dispatch(
        showToast({
          canDisplay: true,
          message: errorMessage || 'Check-Out Failed',
          responseStatus: 'error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [checkoutApiResponse]);

  const offlineCheckOutPress = () => {
    dispatch(
      addOfflineEvents({
        type: 'checkout',
        customer_Id: customerId,
        timestamp: Date.now(),
        checkInId: checkInInfo?.checkInId,
      })
    );
    onCheckOutSuccess();
  };

  const onCheckOutSuccess = () => {
    dispatch(updateCheckInInfo(undefined));
    onClose?.();
    setTimeout(() => {
      dispatch(
        showToast({
          message: 'Check-Out Successful',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }, 100);
  };

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'checkout-modal__drawer' }}
    >
      <Box className="checkout-modal__container">
        <>
          <div className="check-out__pending">
            <img src={SVGS.ConfirmCheckOut} width={135} height={135} />

            <div className="check-out__required-message">
              <span className="check-out__required-message__heading font-semibold">
                {'Check Out'}
              </span>
              <br />
              <span className="check-out__required-message__sub-heading font-regular">
                {'Are you sure you want to check-out?'}
              </span>
            </div>
          </div>

          <CommonButton
            text={'Yes, Check Out'}
            onPress={isOnline ? onCheckOutPress : offlineCheckOutPress}
            buttonStyle={'check-out-modal__confirm-btn'}
            loading={checkoutApiResponse?.isLoading}
            spinnerColor="white"
          />
        </>
      </Box>
    </SwipeableDrawer>
  );
};
