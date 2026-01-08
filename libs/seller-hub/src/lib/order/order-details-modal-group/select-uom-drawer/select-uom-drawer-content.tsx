import { UomMap } from '@zonofi/common/constants/uom';
import { CustomRadio } from '../../../components';
import './select-uom-drawer-content.scss';
import { POLine, UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawerContent: React.FC<{
  onUomChange: (uom: UOM) => void;
  uomList: UOM[];
  selectedUOM?: UOM | undefined;
  lineQty: number;
}> = ({ onUomChange, uomList, selectedUOM, lineQty }) => {
  const baseUOM = uomList.find((uom) => uom.type === 'base');
  return (
    <div className="select-uom-drawer-content-container">
      <div className="select-uom-drawer-content">
        {uomList?.map((uomItem, index) => {
          return (
            <div
              key={`${uomItem.uom}-${index}`}
              className="select-uom-drawer-content-row"
            >
              <CustomRadio
                checked={selectedUOM?.uom === uomItem.uom}
                onSelect={() => onUomChange(uomItem)}
              />
              <span className="font-semibold">{`${lineQty} ${uomItem.uom} - ${
                uomItem.type === 'additional'
                  ? `(${lineQty * uomItem.packSize} ${baseUOM?.uom})`
                  : UomMap[uomItem.uom]
              }`}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
