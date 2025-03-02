import {
  customStaticRanges,
  CustomSvg,
  SelectedDateRange,
  SHARED_SVGS,
} from '@zonofi/shared';
import React from 'react';
import './date-dropdown.scss';
import { DatePickerWithDefinedRange } from '../DatePickerWithDefinedRange/date-picker-with-defined-range';
import { format } from 'date-fns';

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
  const [isCustomRange, setIsCustomRange] = React.useState(false);
  const [customStartDate, setCustomStartDate] = React.useState('');
  const [customEndDate, setCustomEndDate] = React.useState('');
  const onDropdownClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const applySelection = (date: any) => {
    const getFormattedDates = () => {
      const formattedStartDate = format(date.startDate, 'dd-MM-yyyy');
      const formattedEndDate = format(date.endDate, 'dd-MM-yyyy');
      setCustomStartDate(formattedStartDate);
      setCustomEndDate(formattedEndDate);

      return {
        formattedStartDate,
        formattedEndDate,
      };
    };

    if (setSelectedDate) {
      const isPredefined = customStaticRanges.some((range) => {
        const predefinedStart = format(range.range().startDate, 'dd-MM-yyyy');
        const predefinedEnd = format(range.range().endDate, 'dd-MM-yyyy');

        return (
          predefinedStart === getFormattedDates().formattedStartDate &&
          predefinedEnd === getFormattedDates().formattedEndDate
        );
      });

      setIsCustomRange(!isPredefined);
      setSelectedDate({
        label: date.label,
        range: () => date,
      });
      setIsDropdownOpen(false);
    }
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
          <span className="primary-font-regular">
            {isCustomRange
              ? `${customStartDate} to ${customEndDate}`
              : selectedDate.range().label}
          </span>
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
              applySelection={applySelection}
            />
          </div>
        </div>
      )}
    </div>
  );
};
