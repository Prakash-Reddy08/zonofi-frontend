import React from 'react';
import { BottomModal } from '../../../components';
import { ReplaceProductScreenContent } from './replace-product-screen-content';

export const ReplaceProductDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  return (
    <BottomModal
      onLeftAction={() => {
        onClose();
      }}
      leftText="Select Product"
      rightText="Close"
      isVisible={open}
      onRightAction={onClose}
      showSearch={true}
      modalContainerStyles={{
        height: '90vh',
      }}
    >
      {open && <ReplaceProductScreenContent onClose={onClose} />}
    </BottomModal>
  );
};
