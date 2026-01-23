import React from 'react';
import { BottomModal } from '../../../components';
import { ReplaceProductScreenContent } from './replace-product-screen-content';
import { AddLineItems, ProductVariant } from '@zonofi/zono-money-store';

export const ReplaceProductDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  lineItems?: AddLineItems[];
  onReplaceProduct?: (product: ProductVariant) => void;
}> = ({ open, onClose, lineItems, onReplaceProduct }) => {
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
      {open && (
        <ReplaceProductScreenContent
          onClose={onClose}
          lineItems={lineItems}
          onReplaceProduct={onReplaceProduct}
        />
      )}
    </BottomModal>
  );
};
