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
    currentLine?.baseUom
  );

  const uomList = [currentLine?.baseUom, currentLine?.additionalUom].filter(
    Boolean
  ) as UOM[];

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
        lineQty={currentLine?.quantity ?? 0}
      />
    </BottomModal>
  );
};
