import React, { useEffect } from 'react';
import { DateRangePicker, RangeKeyDict } from 'react-date-range';
import './beat-plan-date-picker.scss';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import { ZoButton } from '@zonofi/zo-components';

interface BeatPlanDatePickerProps {
  customStaticRanges: any;
  setIsDateDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** now in ISO format */
  selectedDate: { startDate: string; endDate: string };
  /** parent should store ISO strings */
  applySelection: (range: { startDate: string; endDate: string }) => void;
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
  applySelection,
}) => {
  const today = new Date();

  // 1) internal state in Date form
  const [range, setRange] = React.useState<SelectionRange>({
    startDate: new Date(selectedDate.startDate),
    endDate: new Date(selectedDate.endDate),
    key: 'selection',
  });

  // 2) whenever the parent updates selectedDate, re-sync our range
  useEffect(() => {
    setRange({
      startDate: new Date(selectedDate.startDate),
      endDate: new Date(selectedDate.endDate),
      key: 'selection',
    });
  }, [selectedDate]);

  const handleSelect = (ranges: RangeKeyDict) => {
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
    const payload = {
      startDate: range.startDate.toISOString(),
      endDate: range.endDate.toISOString(),
    };
    applySelection(payload);
    setIsDateDropdownOpen(false);
  };

  return (
    <div
      className="date-picker-with-defined-range"
      style={{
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
        minDate={today} // disable all dates _before_ today
        direction="vertical"
        staticRanges={customStaticRanges}
        inputRanges={[]}
      />
      <ZoButton label="Apply" size="small" onClick={handleApply} />
    </div>
  );
};
