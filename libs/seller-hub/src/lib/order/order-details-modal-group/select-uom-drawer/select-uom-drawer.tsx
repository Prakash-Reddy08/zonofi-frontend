import React, { useMemo, useState } from 'react';
import { BottomModal } from '../../../components';
import { SelectUOMDrawerContent } from './select-uom-drawer-content';
import { POLine, POLineData, UOM } from '@zonofi/zono-money-store';

const getLineProduct = (line?: POLine | POLineData) => {
  if (!line) return undefined;
  if ('productVariant' in line) {
    return line?.productVariant;
  }
  return line?.product;
};

export const SelectUOMDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onUomChange: (uom: UOM) => void;
  currentLine?: POLine | POLineData;
}> = ({ open, onClose, onUomChange, currentLine }) => {
  const lineProduct = useMemo(() => getLineProduct(currentLine), [currentLine]);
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
        packSize: lineProduct?.packSize ?? 1,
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
      clearSearchOnClose={false}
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
