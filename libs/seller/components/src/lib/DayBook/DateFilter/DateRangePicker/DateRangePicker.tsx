import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { SVGS } from '../../../Assets';
import { Colors } from '../../colors';
import { DaybookDateFilterOption } from '../../types/enum';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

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
        width: 228,
        height: 38,
        minWidth: 228,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.enableEdit ? 'rgb(33, 34, 43)' : '#4481B41A',
        borderColor: theme.enableEdit ? '#474747' : '#4381B366',
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === DaybookDateFilterOption.Date_Range && (
        <Icon
          type="antdesign"
          name="calendar"
          size={20}
          color={theme?.enableEdit ? '#9295a5' : theme.secondary}
        />
      )}
      <Text
        style={{
          color:
            selectedId === DaybookDateFilterOption.Date_Range
              ? theme.datepicker.text
              : theme.enableEdit
              ? 'rgb(146, 149, 165)'
              : theme.secondary,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === DaybookDateFilterOption.Date_Range
              ? RFPercentage(1)
              : 15,
          marginRight:
            selectedId === DaybookDateFilterOption.Date_Range ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === DaybookDateFilterOption.Date_Range ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(DaybookDateFilterOption.Date_Range);
          }}
        >
          <img src={SVGS.CreateIcon} />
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
