import { ReportsDateDefaultOptionsArray, DateFilter } from '../helpers/dates';
import { ThemeContext } from '../contexts/ThemeContext';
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
  selectedDate: SelectedDate;
  setSelectedDate: (val: SelectedDate) => any;
  setOpenWeekList: React.Dispatch<React.SetStateAction<boolean>>;
}

export const WeekList: React.FC<WeekListProps> = ({
  selectedDate,
  setSelectedDate,
  setOpenWeekList,
}) => {
  const { theme } = useContext(ThemeContext);
  const weekObj = ReportsDateDefaultOptionsArray;
  return (
    <div className="week-list-option">
      {weekObj.map((item) => (
        <div
          className="option-item"
          style={{
            backgroundColor:
              selectedDate?.label === item?.label ? '#E8F4FA' : '#fff',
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
