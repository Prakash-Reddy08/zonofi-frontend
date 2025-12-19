import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './trip-check-out-modal.scss';
import { SVGS } from '../../assets';
import { CommonButton } from '../../components';
import {
  dispatch,
  ErrorVariants,
  getCheckInInfo,
  getCurrentCustomer,
  showToast,
  updateCheckInInfo,
  useAppSelector,
  OfflineTaskType,
} from '@zonofi/zono-money-store';
import { useState } from 'react';
import { useNetworkContext } from '../../network';
import { triggerTask } from '../../queue/offline';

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
  const currentCustomer = useAppSelector(getCurrentCustomer);
  const [isLoading, setIsLoading] = useState(false);

  const onCheckOutPress = async () => {
    setIsLoading(true);
    await triggerTask(isOnline, {
      type: OfflineTaskType.CHECK_OUT,
      payload: { checkInId: checkInInfo?.checkInId },
      customer: currentCustomer,
      onSuccess: onCheckOutSuccess,
      onError: (err) => {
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
      },
    });
    setIsLoading(false);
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
            onPress={onCheckOutPress}
            buttonStyle={'check-out-modal__confirm-btn'}
            loading={isLoading}
            spinnerColor="white"
          />
        </>
      </Box>
    </SwipeableDrawer>
  );
};
