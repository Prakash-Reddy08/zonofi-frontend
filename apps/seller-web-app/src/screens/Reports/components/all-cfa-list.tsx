import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { DateSelectionRange, Location } from '@zonofi/seller-rtk-store';

interface AllCfaListProps {
  cfaList: Location[];
  dateSelectionRange: DateSelectionRange 
  onApplyClick: (options: string[]) => void;
}
const AllCfaList = (props: AllCfaListProps) => {
  const { cfaList, onApplyClick, dateSelectionRange } = props;
  const [seletedOption, setSelectedOption] = useState<string[]>([]);
  const { theme } = useContext(ThemeContext);
  const onCheckBoxClick = (id: string) => {
    let data = [...seletedOption];
    if (data.includes(id)) {
      data = data.filter((item) => item !== id);
    } else {
      data.push(id);
    }

    setSelectedOption(data);
  };

  return (
    <div className="option">
      <div className="option-list">
        {cfaList.map((item) => (
          <div
            className="option-item"
            onClick={() => {
              onCheckBoxClick(item.id);
            }}
          >
            <img
              alt="svg"
              src={
                seletedOption.includes(item.id)
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.CheckBoxDefault
              }
              width="12px"
              height="12px"
            />
            <Avatar cfa={true} size={24} title={item.supplierName} />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#414854',
              }}
            >
              {item.supplierName}
            </span>
          </div>
        ))}
      </div>
      <button
        className="report-drop-down-button"
        onClick={() => onApplyClick(seletedOption)}
      >
        Apply
      </button>
    </div>
  );
};

export default AllCfaList;
