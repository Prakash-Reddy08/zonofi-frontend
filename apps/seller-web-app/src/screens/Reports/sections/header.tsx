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
  const [activeTag, setActiveTag] = useState([]);

  const timeFrame = [
    { id: '1', name: 'Morning' },
    { id: '2', name: 'Evening' },
  ];

  const handleTimeFrame=(item)=>{
    const isAlreadyFilterApply=activeTag.some((each)=>each.id===item.id)
    console.log(isAlreadyFilterApply,"return the isAlread")
    if (!isAlreadyFilterApply){
      setActiveTag([item])
    }
  }

  console.log(activeTag,"return the activeTag")

  const TimeFrame = () => {
    return (
      <>
        {timeFrame.map((item) => (
          <div className="option-list-item" onClick={()=>handleTimeFrame(item)}>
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
          value={
            activeTag.length>0 ? (
              <div >
                {activeTag?.map((eachTag) => (
                  <div style={{display:'flex',flexDirection:'row',alignItems:'center',}}>
                    <img src={SHARED_SVGS.orderTagIcon} alt='principalReportTag' style={{ filter: 'invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg)',marginRight:4 }} width={14} height={14}/>
                    <div>{eachTag?.name}</div>
                    <img src={SHARED_SVGS.CloseIconOutline} alt='cancalfilterTag' width={14} height={14} style={{marginLeft:3}} />
                  </div>
                ))}
              </div>
            ) : (
              <div>Time frame</div>
            )
          }
          onOpen={() => {
            setOpenTimeFrame(!openTimeFrame);
          }}
          optionList={<TimeFrame />}
        />
        <ReportDropDown
          open={openCfaList}
          value={<div style={{display:'flex', alignItems:'center'}}>
            <img src={SHARED_SVGS.CustomersTabIcon} alt='customerTabIcon' style={{marginRight:8}}/>
            <div>All CFa</div>
          </div>}
          onOpen={() => {
            setOpenCfaList(!openCfaList);
          }}
          optionList={<AllCfaList />}
        />
        <ReportDropDown
          open={openWeekList}
          value={
            <div
              style={{
                flex: 'row',
                justifyContent: 'center',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <img src={SHARED_SVGS.CalendarIcon} style={{ marginRight: 8 }}  alt='calendarIcon'/>
              <div>Today</div>
            </div>
          }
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
          >
            Download
          </span>
        </button>
      </div>
    </div>
  );
};

export default Header;
