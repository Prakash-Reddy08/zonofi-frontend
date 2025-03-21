import React, { useContext, useRef, useState } from 'react';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Z_SVGS } from '../assets';
import DateRangeCalendar from '../data-range-calendar/data-range-calendar';
import { PopupActions } from 'reactjs-popup/dist/types';
import Popup from 'reactjs-popup';
import './data-range-calender-view.scss';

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
  iconSize = 20,
}) => {
  const [highlight, setHighlight] = useState(false);
  const { theme } = useContext(ThemeContext);
  const popupRef = useRef<PopupActions>(null);
  return (
    <TouchableOpacity activeOpacity={1}>
      <Popup
        ref={popupRef}
        trigger={
          <View
            style={[
              styles.icon,
              styles.margin,
              {
                backgroundColor: iconViewColor,
                borderColor: iconViewColor,
              },
              highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected,
            ]}
          >
            <CustomSvg
              svg={Z_SVGS?.NewCalendarIcon}
              colors={{
                fill: highlight ? '#32a7e8' : 'black',
              }}
              height={iconSize}
              width={iconSize}
              className="new-calender-icon"
            />
          </View>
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
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  icon: {
    borderRadius: 2,
    // padding: 4,
  },
  margin: {
    // marginHorizontal: 6,
    marginRight: 3,
  },
});
