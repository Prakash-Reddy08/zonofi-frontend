import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { SVGS } from '../../../../assets';
import './customer-success-modal.scss';
import { CommonButton, Divider } from '../../../../components';
import { TouchableOpacity } from '../../../../common';

interface CustomerSuccessModalProps {
  open: boolean;
  onClose: () => void;
}
export const CustomerSuccessModal: React.FC<CustomerSuccessModalProps> = ({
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
        className: 'success-modal__drawer',
      }}
      disableSwipeToOpen
    >
      <Box className="success-modal__container">
        <div className="success-modal__view">
          <img src={SVGS.CustomerSuccess} />
          <div className="success-modal__view--heading font-semibold">
            {'Customer added successfully!'}
          </div>

          <div className="success-modal__view-info">
            <div className="success-modal__view-info--text font-semibold">
              {
                'Contact Head Office to add this retailer to your beat plan for future servicing.'
              }
            </div>
            <Divider className="divider-style" />
          </div>
        </div>
        <CommonButton
          text={`Share Details`}
          onPress={() => {}}
          buttonStyle={'success-modal__share-btn'}
          spinnerColor={'white'}
        />

        <TouchableOpacity onPress={onClose} className="success-modal__done-btn">
          <div className="success-modal__done-btn-text font-semibold">
            {'Done'}
          </div>
        </TouchableOpacity>
      </Box>
    </SwipeableDrawer>
  );
};
