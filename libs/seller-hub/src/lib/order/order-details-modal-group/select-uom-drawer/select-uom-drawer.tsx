import React, { useState } from 'react';
import { BottomModal } from '../../../components';
import { SelectUOMDrawerContent } from './select-uom-drawer-content';
import { POLine, UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onUomChange: (uom: UOM) => void;
  currentLine?: POLine;
}> = ({ open, onClose, onUomChange, currentLine }) => {
  const [currentUOM, setCurrentUOM] = useState<UOM | undefined>(
    currentLine?.selectedUom
  );

  return (
    <BottomModal
      title="Select UOM"
      leftText="Close"
      onLeftAction={onClose}
      isVisible={open}
      bottomButton="Apply"
      onBottomAction={() => {
        if (currentUOM) {
          onUomChange(currentUOM);
        }
      }}
    >
      <SelectUOMDrawerContent
        onUomChange={setCurrentUOM}
        uomList={currentLine?.uomList ?? []}
        selectedUOM={currentUOM}
      />
    </BottomModal>
  );
};
