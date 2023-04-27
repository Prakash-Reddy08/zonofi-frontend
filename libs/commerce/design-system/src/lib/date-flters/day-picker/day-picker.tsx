import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { SVGS } from '../../assets';
import { DashboardColors } from '../../colors';
import { DateFilterOption } from '../../types';
import { useTheme } from 'react-native-paper';

interface DateRangePickerPlaceholder {
  title?: string;
  placeholder: string;
  selectedId: string;
  getDateSelectedId: (dateSelectedId: string) => void;
}

const DateRangePicker: React.FC<DateRangePickerPlaceholder> = ({
  placeholder,
  selectedId,
  getDateSelectedId,
  title,
}) => {
  const theme = useTheme() as any;
  const { fonts } = theme;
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
<<<<<<< HEAD
        borderColor: DashboardColors.zonoMidnightSkyBackground,
=======
        borderColor: DashboardColors.zonoDarkGrey,
>>>>>>> 70c45a484 (config)
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {/* {selectedId === DateFilterOption.Select_Date && (
        <img src={SVGS.CalendarIcon} alt="" />
      )} */}
      <View style={{flexDirection: 'column'}}>
      {' '}
        <Text
            style={{
              ...fonts.regular,
              fontSize: 14,
              color: '#9295a5',
              marginLeft: -4,
            }}
          >
            {' '}
            {title}{' '}
        </Text>{' '}
      <Text
        style={{
          color:
            selectedId === DateFilterOption.Select_Date
              ? DashboardColors.zonoWhite
              : DashboardColors.zonoDarkGrey,
          fontFamily: 'Fira Sans',
          minWidth: 130,
          fontSize:
            selectedId === DateFilterOption.Select_Date
              ? RFPercentage(1)
              : 15,

          marginRight:
            selectedId === DateFilterOption.Select_Date ? '8%' : 0,
        }}
      >
        {placeholder}
      </Text>
      </View>
      
      {selectedId === DateFilterOption.Select_Date ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(DateFilterOption.Select_Date);
          }}
        >
          <img src={SVGS.CalendarIcon} alt="" />
          
        </TouchableOpacity>
      ) : (
        <img src={SVGS.CalendarIcon} alt="" />
      )}
    </View>
  );
};

export default DateRangePicker;
