import React from 'react';
import { DateRangePicker } from 'react-date-range';
import './date-picker-with-defined-range.scss';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { SelectedDateRange } from '@zonofi/shared';
import { subDays } from 'date-fns';
import { ZoButton } from '@zonofi/zo-components';

interface DatePickerWithDefinedRangeProps {
  customStaticRanges: any;
  setIsDateDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedDateRange;
  setSelectedDate?: React.Dispatch<React.SetStateAction<SelectedDateRange>>;
}

export const DatePickerWithDefinedRange: React.FC<
  DatePickerWithDefinedRangeProps
> = ({
  customStaticRanges,
  setIsDateDropdownOpen,
  selectedDate,
  setSelectedDate,
}) => {
  const [date, setDate] = React.useState({
    startDate: selectedDate?.range().startDate ?? new Date(),
    endDate: selectedDate?.range().endDate ?? new Date(),
    key: 'selection',
  });

  const handleChange = (ranges) => {
    const newRange = ranges['selection'];
    setDate(newRange);
  };

  const applySelection = () => {
    if (setSelectedDate) {
      const selectedLabel =
        customStaticRanges.find(
          (range) =>
            range.range().startDate.getTime() === date.startDate.getTime() &&
            range.range().endDate.getTime() === date.endDate.getTime()
        )?.label || 'Custom Range';

      setSelectedDate({
        label: selectedLabel,
        range: () => date,
      });
      setIsDateDropdownOpen(false);
    }
  };
  return (
    <div
      className="date-picker-with-defined-range"
      style={{
        backgroundColor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        padding: '8px',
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
        size="extraSmall"
        onClick={() => applySelection()}
      />
    </div>
  );
};
