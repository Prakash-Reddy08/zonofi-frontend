import React, { useState } from 'react';
import { BottomModal } from '../../../components';
import { SelectUOMDrawerContent } from './select-uom-drawer-content';
import { UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  uomList: UOM[];
  onUomChange: (uom: UOM) => void;
  selectedUOM?: UOM | undefined;
}> = ({ open, onClose, uomList, onUomChange, selectedUOM }) => {
  const [currentUOM, setCurrentUOM] = useState<UOM | undefined>(selectedUOM);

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
        uomList={uomList}
        selectedUOM={currentUOM}
      />
    </BottomModal>
  );
};
