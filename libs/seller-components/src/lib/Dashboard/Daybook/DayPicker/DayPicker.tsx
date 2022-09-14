import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import calendar from '../../../../Assets/calendar.svg';
import createIcon from '../../../../Assets/createIcon.svg';
import { DashboardColors } from '../../colors';
import { HomeDayFilterOption } from '../../../Home';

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
      {selectedId === HomeDayFilterOption.Select_Date && <img src={calendar} />}
      <Text
        style={{
          color:
            selectedId === HomeDayFilterOption.Select_Date
              ? DashboardColors.zonoDarkGrey
              : DashboardColors.zonoWhite,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === HomeDayFilterOption.Select_Date
              ? RFPercentage(1)
              : 15,
          marginRight:
            selectedId === HomeDayFilterOption.Select_Date ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === HomeDayFilterOption.Select_Date ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(HomeDayFilterOption.Select_Date);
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
