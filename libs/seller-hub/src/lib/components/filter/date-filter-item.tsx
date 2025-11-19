import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import { DateRangeState } from '@zonofi/zono-money-store';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { DATE_RANGE_FILTERS } from './date-range-filters';
import { BottomModal } from '../bottom-modal';
import { DateRangeSelector } from '../date-range';
import moment from 'moment';
import { useCustomDateRange } from '../../hooks';
import { DateRangeKeys } from '../../types';

interface DateFilterItemProps {
  data: DateRangeState;
  dateRangeSelection: DateRangeState | null;
  setDateRangeSelection: (val: DateRangeState | null) => void;
  dateSelectionMode?: 'date' | 'dateRange' | undefined;
}

export const DateFilterItem: React.FC<DateFilterItemProps> = ({
  data,
  setDateRangeSelection,
  dateRangeSelection,
  dateSelectionMode = 'dateRange',
}) => {
  const { showCalender, setShowCalender, dateRangeFromUrl, handleSelect } =
    useCustomDateRange(
      dateRangeSelection as DateRangeState,
      setDateRangeSelection,
      dateSelectionMode
    );

  const [selectedRange, setSelectedRange] = useState<DateRangeState>({
    startDate: data?.startDate,
    endDate: data?.endDate,
  });

  const isUserActionRef = useRef(false);

  useEffect(() => {
    if (isUserActionRef.current) {
      isUserActionRef.current = false;
      return;
    }

    const isStartSame = moment(selectedRange.startDate).isSame(
      data.startDate,
      'day'
    );
    const isEndSame = moment(selectedRange.endDate).isSame(data.endDate, 'day');

    if (!isStartSame || !isEndSame) {
      setSelectedRange({
        startDate: data?.startDate,
        endDate: data?.endDate,
      });
    }
  }, [data]);

  const displayItems = useMemo(() => {
    const items = Object.entries(DATE_RANGE_FILTERS).map(
      ([key, { startDate, endDate }]) => {
        const isStartSame = moment(startDate).isSame(
          selectedRange?.startDate,
          'day'
        );
        const isEndSame = moment(endDate).isSame(selectedRange?.endDate, 'day');

        return {
          id: key,
          value: key,
          selected: isStartSame && isEndSame,
        };
      }
    );

    const custom = {
      id: 'Custom',
      value: 'Custom',
      selected: items.every((item) => !item.selected),
    };

    items.push(custom);
    return items;
  }, [selectedRange]);

  const onPress = (id: string) => {
    isUserActionRef.current = true;

    if (id === 'Custom') {
      setDateRangeSelection(null);
      setShowCalender(true);
    } else {
      const { startDate, endDate } = DATE_RANGE_FILTERS[id as DateRangeKeys];
      const normalizedRange = {
        startDate: moment(startDate).startOf('day').toDate(),
        endDate: moment(endDate).endOf('day').toDate(),
      };

      setSelectedRange(normalizedRange);
      setDateRangeSelection(normalizedRange);
    }
  };

  const formatDateRange = (startDate: Date, endDate: Date) => {
    const start = moment(startDate);
    const end = moment(endDate);

    if (start.year() === end.year()) {
      return `${start.format('DD MMM')} - ${end.format('DD MMM, YYYY')}`;
    } else {
      return `${start.format('DD MMM, YYYY')} - ${end.format('DD MMM, YYYY')}`;
    }
  };

  return (
    <View>
      <View className="filter-modal__sort-group">
        <Text className="filter-modal__sort-title font-semibold">
          {'By Date'}
        </Text>

        <View className="filter-modal__sort-options">
          {displayItems.map(({ id, value, selected }) => (
            <TouchableOpacity
              key={id}
              className="filter-modal__sort-option-view"
              onPress={() => onPress(id)}
            >
              {selected ? (
                <RadioButtonCheckedOutlinedIcon className="filter-radio-checked" />
              ) : (
                <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
              )}
              <View className="filter-modal__sort-option-text">
                <Text
                  className={`filter-modal__sort-option-text-primary font-semibold ${
                    selected ? 'selected-value' : ''
                  }`}
                >
                  {value}
                </Text>
                {dateRangeSelection?.startDate &&
                  dateRangeSelection?.endDate &&
                  selected &&
                  id === 'Custom' && (
                    <Text className="filter-modal__sort-option-text-secondary font-semibold">
                      (
                      {formatDateRange(
                        dateRangeSelection.startDate,
                        dateRangeSelection.endDate
                      )}
                      )
                    </Text>
                  )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <BottomModal
        title={'Date Selection'}
        leftText={'Close'}
        onLeftAction={() => setShowCalender(false)}
        rightText={'Reset'}
        isVisible={showCalender}
        onRightAction={() => {
          setShowCalender(false);
          setDateRangeSelection(null);
        }}
        showDivider
        bottomButton={'Apply'}
        onBottomAction={() => {
          isUserActionRef.current = true;
          setSelectedRange(dateRangeSelection as DateRangeState);
          setShowCalender(false);
        }}
      >
        <DateRangeSelector
          dateState={[
            {
              key: 'selection',
              startDate: moment(
                dateRangeSelection?.startDate ?? dateRangeFromUrl?.startDate
              ).toDate(),
              endDate: moment(
                dateRangeSelection?.endDate ?? dateRangeFromUrl?.endDate
              ).toDate(),
            },
          ]}
          onDateChange={handleSelect}
          dateSelectionMode={dateSelectionMode}
        />
      </BottomModal>
    </View>
  );
};
