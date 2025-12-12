import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import './country-list-modal.scss';

interface CountryListModalProps {
  open: boolean;
  onClose: () => void;
}
export const CountryListModal: React.FC<CountryListModalProps> = ({
  open,
  onClose,
}) => {
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      PaperProps={{
        className: 'country-list__drawer',
      }}
      disableSwipeToOpen
    >
      <Box className="country-list__container">
        <div className="country-list__view">
          <div>{'hello'}</div>
        </div>
      </Box>
    </SwipeableDrawer>
  );
};
