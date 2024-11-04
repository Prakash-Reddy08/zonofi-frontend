
import React, { useContext, useRef, useState } from 'react';
import {
    ThemeContext,
    SelectedReportDate,
    SHARED_SVGS,
    CustomSvg,
    CustomPopUp,
  } from '@zonofi/shared';
import './ZoAiCockpit.scss'  

interface ZoAICockpitProps {
  
}

export const ZoAICockpit: React.FC<ZoAICockpitProps> = () => {
    const { theme } = useContext(ThemeContext);
   const ZoAICockpitRef = useRef(null);
   const [openManageCockpit, setOpenManageCockpit] = useState(false)
   

  return (
    <div className="zo-ai-cockpit-root">
      <div className="zo-ai-cockpit-header">
        <div
          className="zo-ai-cockpit-heading"
          style={theme.fontConfig.semiBold}
        >
           ZoAI Cockpit
        </div>
        <div className="zo-ai-cockpit-filters">
        
          <div className="filter-selection">
            <CustomSvg
              svg={SHARED_SVGS.FilterNew}
              colors={{
                fill: '#6A6A6A',
              }}
              height={20}
              width={20}
            />
            <div
              className="filter-selection-heading"
              style={theme.fontConfig.regular}
            >
              Filter
            </div>
          </div>

          <CustomPopUp
              popupRef={ZoAICockpitRef}
              icon={
                <div className="report-drop-down report-drop-down-select-date">
                  <div className="company-home-report-header-right-container ">
                    <img src={SHARED_SVGS.KPIIcon} alt="" />
                    <span
                      className="company-home-selected-date-label"
                      style={theme.fontConfig.regular}
                    >
                      Manage KPIs
                    </span>
                  </div>
                  <img
                    alt=""
                    width="12px"
                    height="6px"
                    style={{ position: 'absolute', right: '12px' }}
                    src={
                        openManageCockpit ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon
                    }
                  />
                </div>
              }
              open={openManageCockpit}
              event="click"
              onOpen={() => setOpenManageCockpit(true)}
              onClose={() => setOpenManageCockpit(false)}
              arrow={false}
              color={theme.primary}
              position={['bottom center']}
              containerStyles={{ borderRadius: 10 }}
              content={
                <DateList
                  setSelectedDate={setSelectedDate}
                  setOpenDateList={setOpenDateList}
                  selectedDate={selectedDate}
                />
              }
            />
            
        </div>
      </div>

    </div>
  )
}

