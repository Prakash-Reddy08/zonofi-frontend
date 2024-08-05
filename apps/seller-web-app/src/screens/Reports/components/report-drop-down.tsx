import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import './components.scss';

interface ReportDropDownProps {
  width?: string;
  open: boolean;
  onOpen: () => void;
  value: React.JSX.Element;
  optionList: React.JSX.Element;
}

const ReportDropDown = (props: ReportDropDownProps) => {
  const { optionList, value, open, onOpen, width } = props;
  const { theme } = useContext(ThemeContext);
  return (
    <div style={{ position: 'relative' }} onClick={() => onOpen()}>
      <div className="report-drop-down" style={{ width: width ?? '226px' }}>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '12px',
            color: '#091E42',
          }}
        >
          {value}
        </span>
        <img
          alt=""
          width="12px"
          height="6px"
          style={{ position: 'absolute', right: '12px' }}
          src={open ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
        />
      </div>
      {open && <div className="option-list">{optionList} </div>}
    </div>
  );
};

export default ReportDropDown;
