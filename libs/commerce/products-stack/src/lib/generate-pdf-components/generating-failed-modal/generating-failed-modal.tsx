import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './generating-failed-modal.scss';
import Dialog from '@mui/material/Dialog';

interface GeneratingFailedModalProps {
  open: boolean;
  onClose: () => void;
}

export const GeneratingFailedModal: React.FC<GeneratingFailedModalProps> = ({
  open,
  onClose,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: '16px',
        },
      }}
    >
      <div className="generating-failed-modal">
        <img
          src={SHARED_PNGS.GenerationFailedImage}
          alt=""
          className="generating-failed-modal-image"
        />
        <div className="generating-failed-modal-body">
          <div className="generating-failed-modal-body-text">
            <span className="generating-failed-modal-body-text-heading primary-font-semibold">
              PDF generation failed!
            </span>
            <span className="generating-failed-modal-body-text-description primary-font-regular">
              You can retry generating the PDF.
            </span>
          </div>
          <ZoButton
            onClick={() => {}}
            label={'Retry'}
            className="generating-failed-modal-body-button"
          />
        </div>
      </div>
    </Dialog>
  );
};
