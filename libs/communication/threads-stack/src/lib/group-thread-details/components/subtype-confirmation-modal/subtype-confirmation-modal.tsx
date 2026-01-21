import Dialog from '@mui/material/Dialog';
import { ZoButton } from '@zonofi/zo-components';
import './subtype-confirmation-modal.scss';
import { SHARED_PNGS } from '@zonofi/shared';

interface SubtypeConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  groupName: string;
  onSave: () => void;
  isLoading: boolean;
}
export const SubtypeConfirmationModal: React.FC<
  SubtypeConfirmationModalProps
> = ({ open, onClose, groupName, onSave, isLoading }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <div className="subtype-confirmation-modal">
        <img src={SHARED_PNGS.Unavailable} alt="" width={100} height={100} />
        <div className="subtype-confirmation-modal-text">
          <span className="subtype-confirmation-modal-text-heading primary-font-semibold">
            Classify as Non-Business Group
          </span>
          <span className="subtype-confirmation-modal-text-description primary-font-regular">
            Classifying{' '}
            <span className="primary-font-semibold">{groupName}</span> as
            non-business <br /> group will permanently remove it from the thread
            groups and this <br />
            action cannot be undone.
          </span>
        </div>
        <div className="subtype-confirmation-modal-buttons">
          <ZoButton onClick={onClose} label={'Cancel'} className="cancel-btn" />
          <ZoButton
            onClick={onSave}
            label={'Confirm & Save'}
            className="confirm-btn"
            isLoading={isLoading}
          />
        </div>
      </div>
    </Dialog>
  );
};
