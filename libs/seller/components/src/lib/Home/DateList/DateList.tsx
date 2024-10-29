import {
  ReportsDateDefaultOptionsArray,
  DateFilter,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import './DateList.scss';

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}
interface DateListProps {
  selectedDate: SelectedDate;
  setSelectedDate: (val: SelectedDate) => any;
  setOpenDateList: React.Dispatch<React.SetStateAction<boolean>>;
}

export const DateList: React.FC<DateListProps> = ({
  selectedDate,
  setSelectedDate,
  setOpenDateList,
}) => {
  const { theme } = useContext(ThemeContext);
  const DateObj = ReportsDateDefaultOptionsArray;
  return (
    <div className="date-list-option">
      {DateObj.map((item) => (
        <div
          className="option-item"
          style={{
            backgroundColor:
              selectedDate?.label === item?.label ? '#E8F4FA' : '#fff',
          }}
          onClick={() => {
            setSelectedDate(item);
            setOpenDateList(false);
          }}
        >
          <span
            style={{ 
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#414854',
            }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DateList;
