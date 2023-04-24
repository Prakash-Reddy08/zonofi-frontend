import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { SVGS } from '../../Assets';
import { Colors } from '../colors';
import { InvoicesDateFilterOption } from '../types/enum';

interface DateRangePickerPlaceholder {
  placeholder: string;
  selectedId: string;
}

const DateRangePicker: React.FC<DateRangePickerPlaceholder> = ({
  placeholder,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        width: '100%',
        height: 33,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.calendar.background,
        borderColor: theme.calendar.border,
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === InvoicesDateFilterOption.Date_Range && (
        <img src={SVGS.CalendarIcon} />
      )}
      <Text
        style={{
          color:
            selectedId === InvoicesDateFilterOption.Date_Range
              ? theme.datepicker.text
              : theme.datepicker.text,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === InvoicesDateFilterOption.Date_Range
              ? RFPercentage(1)
              : 15,
          marginRight:
            selectedId === InvoicesDateFilterOption.Date_Range ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === InvoicesDateFilterOption.Date_Range ? (
        <img src={SVGS.CreateIcon} />
      ) : (
        <img src={SVGS.CalendarIcon} />
      )}
    </View>
  );
};

export default DateRangePicker;
