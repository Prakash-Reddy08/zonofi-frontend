import React from 'react';
import { View } from 'react-native';
import { DashboardColors } from '../../colors';
import Popup from 'reactjs-popup';
import DayPicker from '../day-picker/day-picker';
import { DayFilterPickerModal } from '../day-filter-picker-modal/day-filter-picker-modal';
import { DateFilterOption } from '../../types';

interface DatePickerProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  selectedDay: string;
  title?: string;
}

export const DatePicker: React.FC<DatePickerProps>  = (
  { 
    getDateSelectedId, 
    selectedId, 
    selectedDay,
    title
  }) => {
  return (
    <View
      style={{
        width: '48%',
      }}
    >
      <Popup
        trigger={
          <View
            style={{
              height: 55,
              width: '100%',
            }}
          >
            {selectedId === DateFilterOption.Select_Date ? (
              <DayPicker
                placeholder={selectedDay}
                title={title}
                selectedId={DateFilterOption.Select_Date}
                getDateSelectedId={(dateSelectedId: string) => {
                  getDateSelectedId(dateSelectedId);
                }}
              />
            ) : (
              <DayPicker
                title={title}
                placeholder={selectedId}
                selectedId={selectedId}
                getDateSelectedId={(dateSelectedId: string) => {
                  getDateSelectedId(dateSelectedId);
                }}
              />
            )}
          </View>
        }
      >
        <DayFilterPickerModal
          getDateSelectedId={(dateSelectedId: string) => {
            getDateSelectedId(dateSelectedId);
          }}
          selectedId={selectedId}
        />
      </Popup>
    </View>
  );
};

export default DatePicker;
