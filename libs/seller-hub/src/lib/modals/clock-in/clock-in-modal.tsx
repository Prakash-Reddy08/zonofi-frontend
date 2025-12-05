import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './clock-in-modal.scss';

interface ClockInModalProps {
  open: boolean;
  onClose: () => void;
}
export const ClockInModal: React.FC<ClockInModalProps> = ({
  open,
  onClose,
}) => {
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen={true}
      PaperProps={{ className: 'clockIn-modal__drawer' }}
    >
      <Box className="clockIn-modal__container">
        <div>{'Trip CHECK_IN_MODAL'}</div>
      </Box>
    </SwipeableDrawer>
  );
};
