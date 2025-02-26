import {
  customStaticRanges,
  CustomSvg,
  SelectedReportDate,
  SHARED_SVGS,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import './date-dropdown.scss';
import { DatePickerWithDefinedRange } from '../DatePickerWithDefinedRange/date-picker-with-defined-range';
import { subDays } from 'date-fns';
import { createStaticRanges } from 'react-date-range';

interface DateDropdownProps {
  isDropdownOpen: boolean;
  popupRef: any;
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedReportDate;
  setSelectedDate: React.Dispatch<React.SetStateAction<SelectedReportDate>>;
}

export const DateDropdown: React.FC<DateDropdownProps> = ({
  isDropdownOpen,
  setIsDropdownOpen,
  popupRef,
  selectedDate,
  setSelectedDate,
}) => {

  const onDropdownClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div
      className="date-dropdown"
      style={{ position: 'relative' }}
      ref={popupRef}
    >
      <div className="date-dropdown-trigger" onClick={() => onDropdownClick()}>
        <div className="date-dropdown-trigger-container">
          <CustomSvg
            svg={SHARED_SVGS.CalendarRoundCorners}
            colors={{ fill: '#8C8C8C' }}
            height={19}
          />
          <span className="primary-font-regular">{selectedDate.label}</span>
        </div>
        <img
          alt=""
          src={isDropdownOpen ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
          height="16px"
          width="12px"
        />
      </div>
      {isDropdownOpen && (
        <div className="date-dropdown-container">
          <div>
            <DatePickerWithDefinedRange
              customStaticRanges={customStaticRanges}
              setIsDateDropdownOpen={setIsDropdownOpen}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </div>
        </div>
      )}
    </div>
  );
};
