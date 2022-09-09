import React from 'react';
import { View, Text } from 'react-native';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import calendar from '../../../Assets/calendar.svg';
import createIcon from '../../../Assets/createIcon.svg';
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
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        width: '100%',
        height: 33,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: Colors.zonoPrimaryDark,
        borderColor: Colors.zonoDarkGrey,
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === InvoicesDateFilterOption.Date_Range && (
        <img src={calendar} />
      )}
      <Text
        style={{
          color:
            selectedId === InvoicesDateFilterOption.Date_Range
              ? Colors.zonoDarkGrey
              : Colors.zonoWhite,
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
        <img src={createIcon} />
      ) : (
        <img src={calendar} />
      )}
    </View>
  );
};

export default DateRangePicker;
