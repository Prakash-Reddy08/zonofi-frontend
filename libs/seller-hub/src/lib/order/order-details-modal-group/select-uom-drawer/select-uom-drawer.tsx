import React, { useMemo, useState } from 'react';
import { BottomModal } from '../../../components';
import { SelectUOMDrawerContent } from './select-uom-drawer-content';
import { POLine, UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onUomChange: (uom: UOM) => void;
  currentLine?: POLine;
}> = ({ open, onClose, onUomChange, currentLine }) => {
  const lineProduct = currentLine?.productVariant;
  const [currentUOM, setCurrentUOM] = useState<UOM | undefined>();

  const uomList = useMemo(() => {
    const base = lineProduct?.baseUOM;
    const additional = lineProduct?.additionalUOM;
    const list: UOM[] = [];
    list.push({ uom: base || 'PCS', type: 'base', packSize: 1 });
    if (additional)
      list.push({
        uom: additional,
        type: 'additional',
        packSize: lineProduct?.packSize,
      });
    return list;
  }, [lineProduct]);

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
