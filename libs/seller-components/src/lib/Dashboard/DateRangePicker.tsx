import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import calendar from '../../../../Assets/calendar.svg';
import createIcon from '../../../../Assets/createIcon.svg';
import { DashboardColors } from './colors';
import { DateFilterOption } from './enum';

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
        backgroundColor: DashboardColors.zonoPrimaryDark,
        borderColor: DashboardColors.zonoDarkGrey,
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === DateFilterOption.Date_Range && <img src={calendar} />}
      <Text
        style={{
          color:
            selectedId === DateFilterOption.Date_Range
              ? DashboardColors.zonoDarkGrey
              : DashboardColors.zonoWhite,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === DateFilterOption.Date_Range ? RFPercentage(1) : 15,
          marginRight: selectedId === DateFilterOption.Date_Range ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === DateFilterOption.Date_Range ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(DateFilterOption.Date_Range);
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
