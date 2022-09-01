import React from 'react';
import { View, Text } from 'react-native';
import calendar from '../../../Assets/calendar.svg';
import createIcon from '../../../Assets/createIcon.svg';
import { Colors } from '../../colors';
import { DateFilterOption } from '../../types/enums';

interface DateRangePickerPlaceholder {
  placeholder: string;
  selectedId: string;
}

const DateRangePicker: React.FC<DateRangePickerPlaceholder> = ({
  placeholder,
  selectedId,
}) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        width: selectedId === DateFilterOption.Date_Range ? 280 : 151,
        height: 33,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.zonoPrimaryDark,
        borderColor: Colors.zonoDarkGrey,
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}>
      {selectedId === DateFilterOption.Date_Range && <img src={calendar} />}
      <Text
        style={{
          color:
            selectedId === DateFilterOption.Date_Range
              ? Colors.zonoDarkGrey
              : Colors.zonoWhite,
          fontFamily: 'Fira Sans',
          fontSize: selectedId === DateFilterOption.Date_Range ? 12 : 15,
          marginRight: selectedId === DateFilterOption.Date_Range ? 60 : 0,
        }}>
        {placeholder}
      </Text>
      {selectedId === DateFilterOption.Date_Range ? (
        <img src={createIcon} />
      ) : (
        <img src={calendar} />
      )}
    </View>
  );
};

export default DateRangePicker;
