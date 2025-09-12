import React, { useContext, useRef, useState } from 'react';
import { Hoverable, ThemeContext, Tooltip } from '@zonofi/shared';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Z_SVGS } from '../assets';
import DateRangeCalendar from '../data-range-calendar/data-range-calendar';
import { PopupActions } from 'reactjs-popup/dist/types';
import Popup from 'reactjs-popup';

interface Props {
  iconViewColor: string;
  calendar?: {
    open: boolean;
    setOpen: (state: boolean) => void;
    dateSelectionRange: { startDate: Date; endDate: Date };
    setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  };
  iconSize?: number;
}

export const CalendarComponent: React.FC<Props> = ({
  iconViewColor,
  calendar,
  iconSize = 24,
}) => {
  const [highlight, setHighlight] = useState(false);
  const { theme } = useContext(ThemeContext);
  const popupRef = useRef<PopupActions>(null);
  return (
    // <TouchableOpacity activeOpacity={1}>
    <Hoverable>
      {(isHovered) => (
        <Popup
          ref={popupRef}
          trigger={
            <div
              style={{
                background: isHovered ? '#EBF6FD' : 'transparent',
                borderRadius: 4,
                padding: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                ...(highlight
                  ? theme.filterButton.selected
                  : theme.filterButton.unselected),
              }}
            >
              <Tooltip title="Calendar" arrow>
                <Image
                  source={{ uri: Z_SVGS.CalenderNew }}
                  style={{
                    height: iconSize,
                    width: iconSize,
                    tintColor: isHovered || highlight ? '#32A7E8' : '#262626',
                  }}
                />
              </Tooltip>
            </div>
          }
          on="click"
          arrow={false}
          onOpen={() => {
            setHighlight(true);
            calendar?.setOpen(true);
          }}
          open={calendar?.open}
          onClose={() => {
            setHighlight(false);
            calendar?.setOpen(false);
          }}
        >
          {calendar ? (
            <DateRangeCalendar
              closeDialog={() => {
                setHighlight(false);
                calendar.setOpen(false);
                popupRef.current?.close();
              }}
              startDate={calendar.dateSelectionRange?.startDate}
              endDate={calendar.dateSelectionRange?.endDate}
              setDateSelectionRange={calendar.setDateSelectionRange}
            />
          ) : undefined}
        </Popup>
      )}
    </Hoverable>
  );
};

const styles = StyleSheet.create({
  icon: {
    borderRadius: 6,
    // padding: 4,
    borderWidth: 1,
  },
  margin: {
    // marginHorizontal: 6,
  },
});
