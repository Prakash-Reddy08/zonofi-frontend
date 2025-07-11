import {
  customStaticRanges,
  CustomSvg,
  DateFilter,
  getDateFilter,
  SelectedDateRange,
  SHARED_SVGS,
} from '@zonofi/shared';
import React from 'react';
import './date-dropdown.scss';
import { DatePickerWithDefinedRange } from '../DatePickerWithDefinedRange/date-picker-with-defined-range';
import { format } from 'date-fns';
import {
  dispatch,
  EpochScreenType,
  updateEpochTimeWithScreen,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface DateDropdownProps {
  isDropdownOpen: boolean;
  popupRef: any;
  setIsDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedDateRange;
  setSelectedDate: React.Dispatch<React.SetStateAction<SelectedDateRange>>;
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

  const applySelection = (date: any) => {
    const label = getDateFilter(date.startDate, date.endDate);
    setSelectedDate({
      label,
      range: () => date,
    });
    dispatch(
      updateEpochTimeWithScreen({
        screen: EpochScreenType.HOME,
        startDate: date.startDate,
        endDate: date.endDate,
      })
    );
    setIsDropdownOpen(false);
  };

  return (
    <div
      className="date-dropdown"
      style={{ position: 'relative' }}
      ref={popupRef}
    >
      <div
        className={`date-dropdown-trigger ${isDropdownOpen && 'dropdownOpen'}`}
        onClick={() => onDropdownClick()}
      >
        <div className="date-dropdown-trigger-container">
          <CustomSvg
            svg={SHARED_SVGS.CalendarRoundCorners}
            colors={{ fill: '#8C8C8C' }}
            height={19}
          />
          <span className="primary-font-regular seller-font-size-regular">
            {selectedDate?.label === DateFilter.CUSTOM_DATE
              ? `${moment(selectedDate?.range().startDate).format(
                  'DD-MM-YYYY'
                )} To ${moment(selectedDate?.range().endDate).format(
                  'DD-MM-YYYY'
                )}`
              : selectedDate?.label}
          </span>
        </div>
        <img
          alt=""
          src={
            isDropdownOpen
              ? SHARED_SVGS.DropdownClose
              : SHARED_SVGS.DropdownOpen
          }
          height="20px"
          width="20px"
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
              applySelection={applySelection}
            />
          </div>
        </div>
      )}
    </div>
  );
};
