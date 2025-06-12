import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { DateFilterOption } from '../../types';
import { useTheme } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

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
  const theme2 = useTheme() as any;
  const { fonts } = theme2;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        flexDirection: 'row',
        height: 60,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.enableEdit ? 'transparent' : '#4481B41A',
        borderColor: theme.enableEdit ? 'rgb(52, 53, 62)' : '#4381B366',
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {/* {selectedId === DateFilterOption.Select_Date && (
        <img src={SVGS.CalendarIcon} alt="" />
      )} */}
      <View style={{ flexDirection: 'column' }}>
        {' '}
        <Text
          style={{
            ...fonts.regular,
            fontSize: 14,
            color: theme.enableEdit ? theme.text.secondary : theme.text.primary,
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
                ? theme.text.secondary
                : theme.text.primary,
            fontFamily: 'Fira Sans',
            minWidth: 130,
            fontSize:
              selectedId === DateFilterOption.Select_Date
                ? RFPercentage(1)
                : 15,

            marginRight: selectedId === DateFilterOption.Select_Date ? '8%' : 0,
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
          <Icon
            type="antdesign"
            name="calendar"
            size={20}
            color={theme?.enableEdit ? '#9295a5' : theme.secondary}
          />
        </TouchableOpacity>
      ) : (
        <Icon
          type="antdesign"
          name="calendar"
          size={20}
          color={theme?.enableEdit ? '#9295a5' : theme.secondary}
        />
      )}
    </View>
  );
};

export default DateRangePicker;
