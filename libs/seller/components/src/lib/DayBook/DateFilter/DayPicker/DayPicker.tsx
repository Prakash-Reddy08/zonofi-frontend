import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { SVGS } from '../../../Assets';
import { DayFilterOption } from '../../types/enum';
import { ThemeContext } from '@zonofi/shared';

interface DateRangePickerPlaceholder {
  placeholder: string;
  selectedId: string;
  getDateSelectedId: (dateSelectedId: string) => void;
}

const DateRangePicker: React.FC<DateRangePickerPlaceholder> = ({
  placeholder,
  selectedId,
  getDateSelectedId,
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
        backgroundColor: theme.datepicker.background,
        borderColor: theme.datepicker.text,
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === DayFilterOption.Select_Date && (
        <img src={SVGS.CalendarIcon} />
      )}
      <Text
        style={{
          color:
            selectedId === DayFilterOption.Select_Date
              ? theme.datepicker.text
              : theme.text.primary,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === DayFilterOption.Select_Date ? RFPercentage(1) : 15,
          marginRight: selectedId === DayFilterOption.Select_Date ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === DayFilterOption.Select_Date ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(DayFilterOption.Select_Date);
          }}
        >
          <img src={SVGS.CreateIcon} />
        </TouchableOpacity>
      ) : (
        <img src={SVGS.CalendarIcon} />
      )}
    </View>
  );
};

export default DateRangePicker;
