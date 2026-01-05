import { CommonButton, CustomRadio } from '@zonofi/seller-hub/components';
import { useState } from 'react';
import './select-uom-drawer-content.scss';
import { UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawerContent: React.FC<{
  onUomChange: (uom: string) => void;
  uomList: UOM[];
  selectedUOM?: string | undefined;
  setSelectedUOM?: (uom: string | undefined) => void;
}> = ({ onUomChange, uomList, selectedUOM, setSelectedUOM }) => {
  const [selectedUom, setSelectedUom] = useState<string | undefined>();
  return (
    <div className="select-uom-drawer-content-container">
      <div className="select-uom-drawer-content">
        {uomList?.map((uom, index) => {
          const value =
            'additionalUOM' in uom && uom.additionalUOM
              ? uom.additionalUOM
              : 'baseUOM' in uom && uom.baseUOM
                ? uom.baseUOM
                : undefined;
          if (!value) return null;

          return (
            <div
              key={`${value}-${index}`}
              className="select-uom-drawer-content-row"
            >
              <CustomRadio
                checked={selectedUom === value}
                onSelect={() => setSelectedUom(value)}
              />
              <span className="font-semibold">{value}</span>
            </div>
          );
        })}
      </div>
      <div className="select-uom-drawer-content-btn-container">
        <CommonButton
          disabled={!selectedUom}
          onPress={() => {
            if (selectedUom) {
              onUomChange(selectedUom);
            }
          }}
          text="Apply"
          buttonStyle="select-uom-drawer-content-btn font-semibold"
        />
      </div>
    </div>
  );
};
