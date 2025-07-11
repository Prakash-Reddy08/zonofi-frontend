import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState, forwardRef } from 'react';
import DatePicker from 'react-datepicker';
import './year-month-picker.scss';
interface DatePickerProps {
  date: Date;
  setDate: React.Dispatch<React.SetStateAction<Date>>;
}
export const YearAndMonthPicker: React.FC<DatePickerProps> = ({
  date,
  setDate,
}) => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const handleCalendarOpen = () => {
    setIsCalendarOpen(true);
  };

  const handleCalendarClose = () => {
    setIsCalendarOpen(false);
  };
  return (
    <DatePicker
      selected={date}
      onChange={(d: Date | null) => setDate(d)}
      dateFormat="MMMM yyyy"
      showMonthYearPicker
      showPopperArrow={false}
      customInput={<CustomMonthYearInput isOpen={isCalendarOpen} />}
      onCalendarOpen={handleCalendarOpen}
      onCalendarClose={handleCalendarClose}
      maxDate={new Date()}
    />
  );
};
interface CustomInputProps {
  value?: string;
  onClick?: () => void;
  isOpen?: boolean;
}
const CustomMonthYearInput = forwardRef<HTMLDivElement, CustomInputProps>(
  ({ value, onClick, isOpen }, ref) => (
    <div className="custom-date-input" onClick={onClick} ref={ref}>
      <img
        alt=""
        src={SHARED_SVGS.CalendarIcon}
        className="icon calendar-icon"
      />
      <span className="date-text primary-font-regular">{value}</span>
      <img
        src={isOpen ? SHARED_SVGS.ArrowDown : SHARED_SVGS.ArrowUp}
        className="icon arrow-icon"
        width={16}
        height={16}
        alt=""
      />
    </div>
  )
);
