import React from 'react';
import { DateRangePicker } from 'react-date-range';
import './date-picker-with-defined-range.scss';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { DateFilter, SelectedReportDate } from '@zonofi/shared';
import { subDays } from 'date-fns';
import { ZoButton } from '@zonofi/zo-components';

interface DatePickerWithDefinedRangeProps {
  customStaticRanges: any;
  setIsDateDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedReportDate;
  setSelectedDate?: React.Dispatch<React.SetStateAction<SelectedReportDate>>;
}

export const DatePickerWithDefinedRange: React.FC<
  DatePickerWithDefinedRangeProps
> = ({ customStaticRanges, setIsDateDropdownOpen, selectedDate, setSelectedDate }) => {
  const [date, setDate] = React.useState({
    startDate: selectedDate?.dateTime?.startDate ?? new Date(),
    endDate: selectedDate?.dateTime?.endDate ?? new Date(),
    key: 'selection',
  });

  const handleChange = (ranges) => {
    const newRange = ranges['selection'];
    setDate(newRange);
  };

  const applySelection = () => {
    if (setSelectedDate) {
      setSelectedDate({
        label: DateFilter.CUSTOM_DATE,
        dateTime: {
          startDate: date.startDate,
          endDate: date.endDate,
        },
      })
      setIsDateDropdownOpen(false);
    }
  }
  return (
    <div
      className="date-picker-with-defined-range"
      style={{
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        padding: '8px'
      }}
    >
      <DateRangePicker
        className="primary-font-regular"
        ranges={[date]}
        onChange={handleChange}
        // scroll={{ enabled: true }}
        minDate={subDays(new Date(), 900)}
        direction="vertical"
        maxDate={new Date()}
        staticRanges={customStaticRanges}
        inputRanges={[]}
      />
      <ZoButton
        label="Apply"
        size='extraSmall'
        onClick={() => applySelection()}
      />
    </div>
  );
};
