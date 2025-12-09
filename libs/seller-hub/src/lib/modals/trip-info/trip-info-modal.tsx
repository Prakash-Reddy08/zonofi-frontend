import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { SVGS } from '../../assets';
import { CommonButton } from '../../components';
import './trip-info-modal.scss';
import { TripInfoTaskType } from '../../types';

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
        <>
          <div className="trip-info__pending">
            <img src={SVGS.NoClockInIcon} width={135} height={135} />

            <div className="trip-info__required-message">
              <span className="trip-info__required-message__heading font-semibold">
                {'Clock In Required'}
              </span>
              <br />
              <span className="trip-info__required-message__sub-heading font-regular">
                {'You need to clock in before performing any other actions.'}
              </span>
            </div>
          </div>

          <CommonButton
            text={'Clock In'}
            onPress={onPress}
            buttonStyle={'clockin-modal__confirm-btn'}
          />
        </>
      </Box>
    </SwipeableDrawer>
  );
};
