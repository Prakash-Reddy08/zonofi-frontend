import {
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import './styles.scss';

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}
interface WeekListProps {
  setSelectedDate: React.Dispatch<React.SetStateAction<SelectedDate>>;
  selectedDate: SelectedDate;
  setOpenWeekList: React.Dispatch<React.SetStateAction<boolean>>;
}

export const WeekList: React.FC<WeekListProps> = ({
  setSelectedDate,
  selectedDate,
  setOpenWeekList,
}) => {
  const { theme } = useContext(ThemeContext);
  const weekObj = CFAReportsDateSelectionOptionsArray;
  return (
    <div className="week-list-option">
      {weekObj.map((item) => (
        <div
          className="option-item"
          style={{
            backgroundColor:
              selectedDate.label === item.label ? '#E8F4FA' : '#fff',
          }}
          onClick={() => {
            setSelectedDate(item);
            setOpenWeekList(false);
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

export default WeekList;
