import Dialog from '@mui/material/Dialog';
import Fade from '@mui/material/Fade';
import { TransitionProps } from '@mui/material/transitions';
import ZoButton from '@zonofi/zo-components/input/zo-button/zo-button';
import React from 'react';
import './confirmation-modal.scss';

interface ConfirmationModalProps {
  open: boolean;
  onExitClick: () => void;
  onContinueClick: () => void;
}

const FadeTransition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>
) {
  return <Fade ref={ref} {...props} timeout={500} />;
});

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onExitClick,
  onContinueClick,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onContinueClick}
      TransitionComponent={FadeTransition}
      PaperProps={{
        sx: {
          borderRadius: '32px',
        },
      }}
    >
      <div className="confirmation-modal">
        <div className="confirmation-modal-content">
          <span className="confirmation-modal-content-text primary-font-semibold">
            Are you sure you want to exit the chat screen?
          </span>
        </div>
        <div className="confirmation-modal-buttons">
          <ZoButton
            label={'Exit Chat'}
            onClick={onExitClick}
            className="exit-btn"
          />
          <ZoButton
            label={'Keep Chatting'}
            onClick={onContinueClick}
            className="continue-btn"
          />
        </div>
      </div>
    </Dialog>
  );
};
