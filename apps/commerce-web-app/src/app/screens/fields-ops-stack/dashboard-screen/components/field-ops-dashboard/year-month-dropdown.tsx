import React, { useEffect, useState } from 'react';
import './year-month-dropdown.scss';
import classNames from 'classnames';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const startYear = 2021;
const currentDate = new Date();
const currentYear = currentDate.getFullYear();
const currentMonth = currentDate.getMonth();

interface YearMonthDropdownProps {
  year?: number;
  month?: number;
  handleChange: (year: number, month: number) => void;
}
export const YearMonthDropdown: React.FC<YearMonthDropdownProps> = ({
  year,
  month,
  handleChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const toggleDropdown = () => setIsOpen(!isOpen);
  const calendarRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.year-month-dropdown-button'))
      return;
    setIsOpen(false);
  });
  const handleSelect = (year: number, month: number) => {
    if (year === currentYear && month > currentMonth) return;
    setSelectedMonth(month);
    handleChange(year, month);
    setIsOpen(false);
  };

  useEffect(() => {
    if (year) {
      setSelectedYear(year);
    }
    if (month) {
      setSelectedMonth(month);
    }
  }, [year, month]);
  return (
    <div className="year-month-dropdown-wrapper">
      <div
        className={`year-month-dropdown-button primary-font-regular ${isOpen ? 'open' : ''}`}
        onClick={toggleDropdown}
        ref={calendarRef}
      >
        <img
          alt=""
          src={SHARED_SVGS.CalendarIcon}
          className="icon calendar-icon"
        />
        {months[selectedMonth]} {selectedYear}
        <img
          src={isOpen ? SHARED_SVGS.SelectArrowUp : SHARED_SVGS.SelectArrowDown}
          className="icon arrow-icon"
          width={20}
          height={20}
          alt=""
        />
      </div>

      {isOpen && (
        <div className="year-month-dropdown-menu">
          <div className="year-month-dropdown-list">
            <div className="year-list">
              {[...Array.from({ length: currentYear - startYear + 1 })].map(
                (_, i) => {
                  const year = startYear + i;
                  return (
                    <div
                      key={year}
                      className={classNames('year-item primary-font-regular', {
                        selected: year === selectedYear,
                      })}
                      onClick={() => setSelectedYear(year)}
                    >
                      {year}
                    </div>
                  );
                }
              )}
            </div>
            <div className="year-month-divider" />
            <div className="month-list">
              {months.map((month, i) => {
                const isDisabled =
                  selectedYear === currentYear && i > currentMonth;
                return (
                  <div
                    key={month}
                    className={classNames('month-item primary-font-regular', {
                      selected: selectedMonth === i,
                      disabled: isDisabled,
                    })}
                    onClick={() => !isDisabled && handleSelect(selectedYear, i)}
                  >
                    {month}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
