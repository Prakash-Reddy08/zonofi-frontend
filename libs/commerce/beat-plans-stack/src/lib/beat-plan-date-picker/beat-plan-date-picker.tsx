import React, { useEffect, useState, CSSProperties } from 'react';
import { DateRangePicker, RangeKeyDict } from 'react-date-range';
import './beat-plan-date-picker.scss';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { ZoButton } from '@zonofi/zo-components';

interface BeatPlanDatePickerProps {
  customStaticRanges: any;
  setIsDateDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: { startDate: string; endDate: string };
  selectedDateRange: { startDate: Date; endDate: Date };
  applySelection: (range: { startDate: string; endDate: string }) => void;
  disabled?: boolean;
}

type SelectionRange = {
  startDate: Date;
  endDate: Date;
  key: 'selection';
};

export const BeatPlanDatePicker: React.FC<BeatPlanDatePickerProps> = ({
  customStaticRanges,
  setIsDateDropdownOpen,
  selectedDate,
  selectedDateRange,
  applySelection,
  disabled = false,
}) => {
  const today = new Date();

  const [range, setRange] = useState<SelectionRange>({
    startDate: selectedDate.startDate
      ? new Date(selectedDate.startDate)
      : selectedDateRange.startDate,
    endDate: selectedDate.endDate
      ? new Date(selectedDate.endDate)
      : selectedDateRange.endDate,
    key: 'selection',
  });

  useEffect(() => {
    if (selectedDate?.startDate && selectedDate?.endDate) {
      setRange({
        startDate: new Date(selectedDate.startDate),
        endDate: new Date(selectedDate.endDate),
        key: 'selection',
      });
    }
  }, [selectedDate]);

  const handleSelect = (ranges: RangeKeyDict) => {
    if (disabled) return;
    const sel = ranges.selection;
    if (sel.startDate && sel.endDate) {
      setRange({
        startDate: sel.startDate,
        endDate: sel.endDate,
        key: 'selection',
      });
    }
  };

  const handleApply = () => {
    if (disabled) return;
    applySelection({
      startDate: range.startDate.toISOString(),
      endDate: range.endDate.toISOString(),
    });
    setIsDateDropdownOpen(false);
  };

  const containerStyle: CSSProperties = {
    pointerEvents: disabled ? 'none' : 'auto',
    opacity: disabled ? 0.5 : 1,
  };

  return (
    <div
      className="date-picker-with-defined-range primary-font-regular"
      style={{
        ...containerStyle,
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        padding: 8,
      }}
    >
      <DateRangePicker
        ranges={[range]}
        onChange={handleSelect}
        minDate={today}
        shownDate={today}
        direction="vertical"
        staticRanges={customStaticRanges}
        inputRanges={[]}
        className="primary-font-regular"
      />
      <ZoButton
        label="Apply"
        size="small"
        onClick={handleApply}
        disabled={disabled}
      />
    </div>
  );
};
