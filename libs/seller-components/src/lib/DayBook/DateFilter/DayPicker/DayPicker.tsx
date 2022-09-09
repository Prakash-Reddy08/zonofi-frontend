import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import calendar from '../../../../Assets/calendar.svg';
import createIcon from '../../../../Assets/createIcon.svg';
import { Colors } from '../../colors';
import { DayFilterOption } from '../../types/enum';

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
      {selectedId === DayFilterOption.Select_Date && <img src={calendar} />}
      <Text
        style={{
          color:
            selectedId === DayFilterOption.Select_Date
              ? Colors.zonoDarkGrey
              : Colors.zonoWhite,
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
          <img src={createIcon} />
        </TouchableOpacity>
      ) : (
        <img src={calendar} />
      )}
    </View>
  );
};

export default DateRangePicker;
