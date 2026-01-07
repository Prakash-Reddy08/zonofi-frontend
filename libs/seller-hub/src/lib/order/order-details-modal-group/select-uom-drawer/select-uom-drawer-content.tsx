import { CustomRadio } from '../../../components';
import './select-uom-drawer-content.scss';
import { UOM } from '@zonofi/zono-money-store';

export const SelectUOMDrawerContent: React.FC<{
  onUomChange: (uom: UOM) => void;
  uomList: UOM[];
  selectedUOM?: UOM | undefined;
}> = ({ onUomChange, uomList, selectedUOM }) => {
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
              <span className="font-semibold">{uomItem.uom}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
