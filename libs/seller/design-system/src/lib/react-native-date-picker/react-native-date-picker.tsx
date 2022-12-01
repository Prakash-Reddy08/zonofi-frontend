import moment from 'moment';
import React from 'react';
import { useState } from 'react';
import { DatePickerModal } from 'react-native-paper-dates';

/* eslint-disable-next-line */
export interface ReactNativeDatePickerProps {
  variant: 'single' | 'range';
  openDateRange: boolean;
  setOpenDateRange: (state: boolean) => void;
  dateRange: {
    startDate: Date;
    endDate: Date;
  };
  setDateRange: (date: { startDate: Date; endDate: Date }) => void;
}

export const ReactNativeDatePicker: React.FC<ReactNativeDatePickerProps> = ({
  variant,
  openDateRange,
  setOpenDateRange,
  setDateRange,
  dateRange,
}) => {
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirmRange = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );
  const onConfirm = React.useCallback(
    ({ date }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: date, endDate: date });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <>
      {variant === 'range' ? (
        <DatePickerModal
          locale="en"
          mode="range"
          visible={openDateRange}
          onDismiss={onDismiss}
          startDate={dateRange.startDate}
          endDate={dateRange.endDate}
          onConfirm={onConfirmRange}
        />
      ) : (
        <DatePickerModal
          locale="en"
          mode="single"
          visible={openDateRange}
          onDismiss={onDismiss}
          date={dateRange.startDate}
          onConfirm={onConfirm}
        />
      )}
    </>
  );
};

export default ReactNativeDatePicker;
