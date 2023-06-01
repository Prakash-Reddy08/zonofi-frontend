import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { SVGS } from '../../Assets';
import Icon from 'react-native-easy-icon';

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
        width: 228,
        height: 38,
        minWidth: 228,
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.enableEdit ? 'rgb(33, 34, 43)' : '#4481B41A',
        borderColor: theme.enableEdit ? '' : '#4381B366',
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === InvoicesDateFilterOption.Date_Range && (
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
            selectedId === InvoicesDateFilterOption.Date_Range
              ? theme.datepicker.text
              : theme.enableEdit
              ? 'rgb(146, 149, 165)'
              : theme.secondary,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === InvoicesDateFilterOption.Date_Range
              ? RFPercentage(1)
              : 15,
          marginRight: 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === InvoicesDateFilterOption.Date_Range ? (
        <img src={SVGS.CreateIcon} />
      ) : (
        <Icon
          type="antdesign"
          name="calendar"
          size={20}
          color={theme.enableEdit ? '#9295a5' : theme.secondary}
        />
      )}
    </View>
  );
};

export default DateRangePicker;
