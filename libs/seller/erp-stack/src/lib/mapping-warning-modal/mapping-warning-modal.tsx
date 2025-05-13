import React from 'react';
import Modal from '@mui/material/Modal';
import { ZoButton } from '@zonofi/zo-components';
import { Checkbox } from '@mui/material';
import './mapping-warning-modal.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';

interface ColumnMappingWarningModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (isChecked: boolean) => void;
}

export const ColumnMappingWarningModal: React.FC<
  ColumnMappingWarningModalProps
> = ({ open, onClose, onSubmit }) => {
  const [checked, setChecked] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  const onClickSubmit = () => {
    onSubmit(!checked);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="column-mapping-warning-modal">
        <img src={Z_SVGS.InfoIcon3} />
        <span className="primary-font-semibold seller-font-size-sub-heading">
          Do you want to save this column mapping?
        </span>
        <span className="primary-font-regular seller-font-size-regular column-mapping-warning-modal-grey-text">
          Select the checkbox below to save this mapping for all future uploads
          (this will also update your ERP sync mapping). Leave it unchecked to
          use it only for this upload.
        </span>

        <div>
          <Checkbox
            checked={checked}
            onChange={handleChange}
            inputProps={{ 'aria-label': 'controlled' }}
          />{' '}
          <span className="primary-font-semibold seller-font-size-regular column-mapping-warning-modal-grey-text">
            Set as my default mapping
          </span>{' '}
          <span className="primary-font-regular seller-font-size-regular column-mapping-warning-modal-grey-text">
            (Uncheck to apply only this time)
          </span>
        </div>
        <ZoButton
          onClick={onClickSubmit}
          variant="primary"
          size="medium"
          label={'Continue'}
        />
      </div>
    </Modal>
  );
};
