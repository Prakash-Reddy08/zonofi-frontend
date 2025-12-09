import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './trip-check-out-modal.scss';

interface TripCheckOutModalProps {
  open: boolean;
  onClose: () => void;
}
interface TripCheckOutModalProps {
  open: boolean;
  onClose: () => void;
}

export const TripCheckOutModal: React.FC<TripCheckOutModalProps> = ({
  open,
  onClose,
}) => {
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'checkout-modal__drawer' }}
    >
      <Box className="checkout-modal__container"></Box>
    </SwipeableDrawer>
  );
};
