import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { SVGS } from '../../assets';
import { CommonButton } from '../../components';
import './trip-info-modal.scss';
import { TripInfoTaskType } from '../../types';
import { getCustomerInfo, useAppSelector } from '@zonofi/zono-money-store';
import { useNetworkContext } from '../../network';
import { NoInternetView } from '../clock-in/no-internet-view';

interface TripInfoModalProps {
  open: boolean;
  onClose: () => void;
  onPress: () => void;
  type: TripInfoTaskType;
}

export const TripInfoModal: React.FC<TripInfoModalProps> = ({
  open,
  onClose,
  onPress,
  type,
}) => {
  const customerInfo = useAppSelector(getCustomerInfo);
  const { networkStatus: isOnline } = useNetworkContext();

  const tripInfoConfig = {
    [TripInfoTaskType.NOT_CLOCKED_IN]: {
      image: SVGS.NoClockInIcon,
      heading: 'Clock In Required',
      subHeading: 'You need to clock in before performing any other actions.',
      buttonText: 'Clock In',
    },
    [TripInfoTaskType.ALREADY_CHECKED_IN]: {
      image: SVGS.ConfirmCheckOut,
      heading: 'Existing Check In',
      subHeading: `You have already checked in for ${customerInfo?.customerName}.`,
      buttonText: `Go to Customer`,
    },
    [TripInfoTaskType.NOT_CHECKED_OUT]: {
      image: SVGS.ConfirmCheckOut,
      heading: 'Missed Check Out',
      subHeading: `You haven't finished last trip for ${customerInfo?.customerName}.`,
      buttonText: `Go to Customer`,
    },
    [TripInfoTaskType.NOT_CHECKED_IN]: {
      image: SVGS.ConfirmCheckOut,
      heading: 'Check In Required',
      subHeading: 'You need to check in before performing any other actions.',
      buttonText: `Check In`,
    },
  };

  const config = tripInfoConfig?.[type];

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'trip-info-modal__drawer' }}
    >
      <Box className="trip-info-modal__container">
        {!isOnline && type === TripInfoTaskType.NOT_CHECKED_OUT ? (
          <NoInternetView />
        ) : (
          <>
            <div className="trip-info__pending">
              <img src={config?.image} width={135} height={135} />
              <div className="trip-info__required-message">
                <span className="trip-info__required-message__heading font-semibold">
                  {config?.heading}
                </span>
                <br />
                <span className="trip-info__required-message__sub-heading font-regular">
                  {config?.subHeading}
                </span>
              </div>
            </div>

            <CommonButton
              text={config?.buttonText}
              onPress={onPress}
              buttonStyle={'clockin-modal__confirm-btn'}
            />
          </>
        )}
      </Box>
    </SwipeableDrawer>
  );
};
