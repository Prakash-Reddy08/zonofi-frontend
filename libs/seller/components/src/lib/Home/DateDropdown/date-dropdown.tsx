import {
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
  selectedDate: SelectedReportDate;
  setSelectedDate: React.Dispatch<React.SetStateAction<SelectedReportDate>>;
}

const customStaticRanges = createStaticRanges([
  {
    label: 'Today',
    range: () => ({
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    }),
  },
  {
    label: 'Yesterday',
    range: () => ({
      startDate: subDays(new Date(), 1),
      endDate: subDays(new Date(), 1),
      key: 'selection',
    }),
  },
  {
    label: 'Last 7 Days',
    range: () => ({
      startDate: subDays(new Date(), 7),
      endDate: new Date(),
      key: 'selection',
    }),
  },
  {
    label: 'Last 30 Days',
    range: () => ({
      startDate: subDays(new Date(), 30),
      endDate: new Date(),
      key: 'selection',
    }),
  },
]);

export const DateDropdown: React.FC<DateDropdownProps> = ({
  selectedDate,
  setSelectedDate,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const dateRef = useRef<HTMLDivElement>(null);

  const onDropdownClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  React.useEffect(() => {
    console.log('selectedDate: ', selectedDate);
  }, [selectedDate]);
  return (
    <div
      className="date-dropdown"
      style={{ position: 'relative' }}
      ref={dateRef}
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
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </div>
        </div>
      )}
    </div>
  );
};
