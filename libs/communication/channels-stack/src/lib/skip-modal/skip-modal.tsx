import WarningModal from '../warning-modal/warning-modal';
import React from 'react';

interface SkipModalProps {
  open: boolean;
  onClose: () => void;
  onCancel: () => void;
}

export const SkipModal: React.FC<SkipModalProps> = ({
  open,
  onCancel,
  onClose,
}) => {
  return (
    <WarningModal
      open={open}
      onClose={onCancel}
      heading={'Skip adding people?'}
      content={
        'You can always add members later by clicking the info button at the top of this channel.'
      }
      cancelButton={{ text: 'Go Back', onPress: onCancel }}
      primaryButton={{ text: 'Close', onPress: onClose }}
    />
  );
};
