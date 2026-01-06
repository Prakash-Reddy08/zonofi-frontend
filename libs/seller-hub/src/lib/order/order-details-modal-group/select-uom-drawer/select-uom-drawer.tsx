import React from 'react';
import { BottomModal } from '../../../components';
import { SelectUOMDrawerContent } from './select-uom-drawer-content';
import { UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  uomList: UOM[];
  onUomChange: (uom: string) => void;
  selectedUOM?: string | undefined;
  setSelectedUOM?: (uom: string | undefined) => void;
}> = ({ open, onClose, uomList, onUomChange, selectedUOM, setSelectedUOM }) => {
  return (
    <BottomModal
      children={
        <SelectUOMDrawerContent
          onUomChange={onUomChange}
          uomList={uomList}
          selectedUOM={selectedUOM}
          setSelectedUOM={setSelectedUOM}
        />
      }
      title="Select UOM"
      leftText="Close"
      onLeftAction={onClose}
      isVisible={open}
    />
  );
};
