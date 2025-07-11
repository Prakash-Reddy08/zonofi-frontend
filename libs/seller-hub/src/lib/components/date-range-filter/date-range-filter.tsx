import React from 'react';
import './date-range-filter.scss';
import {
  applyFiltersByRoute,
  DateRangeState,
  dispatch,
  FilterRoute,
} from '@zonofi/zono-money-store';
import { isToday, isYesterday } from '../../helper';
import { SVGS } from '../../assets';
import moment from 'moment';
import { useDateRange } from '../../hooks';

interface DateRangeFilterProps {
  // dateRange: DateRangeState;
  // setDateRange: (val: DateRangeState) => void;
  handleCustomRange: () => void;
}

export const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  // dateRange,
  // setDateRange,
  handleCustomRange,
}) => {
  const {
    setDateRangeSelection,
    applyNewDateRange,
    dateRangeSelection: dateRange,
  } = useDateRange(FilterRoute.Order);

  const todayRange = isToday(
    dateRange.startDate.toString(),
    dateRange.endDate.toString()
  );
  const yesterdayRange = isYesterday(
    dateRange.startDate.toString(),
    dateRange.endDate.toString()
  );
  const items = [
    {
      id: 'today',
      icon: 'T',
      isIcon: false,
      isSelected: todayRange,
      onPress: () => {
        applyNewDateRange({
          startDate: moment().startOf('day').toDate(),
          endDate: moment().endOf('day').toDate(),
        });
        dispatch(applyFiltersByRoute({ route: FilterRoute.Order }));
      },
    },
    {
      id: 'yesterday',
      icon: 'Y',
      isIcon: false,
      isSelected: yesterdayRange,
      onPress: () => {
        applyNewDateRange({
          startDate: moment().subtract(1, 'day').startOf('day').toDate(),
          endDate: moment().subtract(1, 'day').endOf('day').toDate(),
        });
        dispatch(applyFiltersByRoute({ route: FilterRoute.Order }));
      },
    },
    {
      id: 'custom',
      icon: SVGS.CalenderIcon,
      isIcon: true,
      isSelected: !todayRange && !yesterdayRange,
      onPress: handleCustomRange,
    },
  ];
  return (
    <div className="date-range-filter_container font-semibold">
      {items.map(({ id, icon, isIcon, isSelected, onPress }) => (
        <div
          key={id}
          className={`date-range-filter_item ${isSelected ? 'selected' : ''}`}
          onClick={onPress}
        >
          {isIcon ? (
            <img src={icon} alt="" className="contents" />
          ) : (
            <div className="contents">{icon}</div>
          )}
        </div>
      ))}
    </div>
  );
};
