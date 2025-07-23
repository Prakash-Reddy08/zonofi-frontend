import { Player } from '@lottiefiles/react-lottie-player';
import { SHARED_LOTTIES } from '@zonofi/shared';
import React from 'react';
import Dialog from '@mui/material/Dialog';
import './generating-pdf-modal.scss';

interface GeneratingPDFModalProps {
  open: boolean;
}

export const GeneratingPDFModal: React.FC<GeneratingPDFModalProps> = ({
  open,
}) => {
  return (
    <Dialog
      open={open}
      PaperProps={{
        sx: {
          borderRadius: '16px',
        },
      }}
    >
      <div className="generating-pdf-modal">
        <Player
          src={SHARED_LOTTIES.LoadingAnimationLottie}
          loop
          autoplay
          className="generating-pdf-modal-animation"
        />
        <span className="generating-pdf-modal-text primary-font-semibold">
          Pdf is generating, please wait...
        </span>
      </div>
    </Dialog>
  );
};
