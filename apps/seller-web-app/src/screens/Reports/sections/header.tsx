import React, { useContext } from 'react';
import ReportDropDown from '../components/report-drop-down';
import { ThemeContext } from '@zonofi/shared';
import './section.scss';

const Header = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="header">
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: '20px',
          color: '#1D1D22',
          alignSelf: 'center',
        }}
      >
        Reports
      </span>
      <div className="header-left">
        <ReportDropDown />
        <button>Download</button>
      </div>
    </div>
  );
};

export default Header;
