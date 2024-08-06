import React, { useContext, useState } from 'react';
import ReportDropDown from '../components/report-drop-down';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './section.scss';
import '../components/components.scss';
import AllCfaList from '../components/all-cfa-list';
import WeekList from '../components/week-list';

const Header = () => {
  const { theme } = useContext(ThemeContext);
  const [openTimeFrame, setOpenTimeFrame] = useState(false);
  const [openCfaList, setOpenCfaList] = useState(false);
  const [openWeekList, setOpenWeekList] = useState(false);

  const timeFrame = [
    { id: '1', name: 'Morning' },
    { id: '2', name: 'Evening' },
  ];

  const TimeFrame = () => {
    return (
      <>
        {timeFrame.map((item) => (
          <div className="option-list-item">
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#414854',
              }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </>
    );
  };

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
        <ReportDropDown
          open={openTimeFrame}
          width="150px"
          value={<div>Time frame</div>}
          onOpen={() => {
            setOpenTimeFrame(!openTimeFrame);
          }}
          optionList={<TimeFrame />}
        />
        <ReportDropDown
          open={openCfaList}
          value={<div>All CFa</div>}
          onOpen={() => {
            setOpenCfaList(!openCfaList);
          }}
          optionList={<AllCfaList />}
        />
        <ReportDropDown
          open={openWeekList}
          value={<div>Today</div>}
          onOpen={() => {
            setOpenWeekList(!openWeekList);
          }}
          optionList={<WeekList />}
        />
        <button className="download-button">
          <img alt="download" src={SHARED_SVGS.Download} />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#FFFFFF',
            }}
            onClick={() => methodDoesNotExist()}
          >
            Download
          </span>
        </button>
      </div>
    </div>
  );
};

export default Header;
