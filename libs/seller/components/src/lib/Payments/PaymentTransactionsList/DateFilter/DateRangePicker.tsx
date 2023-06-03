import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../colors';
import { SVGS } from '../../../Assets';
import { PaymentsDateFilterOption } from '../../types/enums';
import { ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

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
        borderColor: theme.enableEdit ? '#474747' : '#4381B366',
        borderStyle: 'solid',
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 9,
      }}
    >
      {selectedId === PaymentsDateFilterOption.Date_Range && (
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
            selectedId === PaymentsDateFilterOption.Date_Range
              ? Colors.zonoDarkGrey
              : Colors.zonoWhite,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === PaymentsDateFilterOption.Date_Range ? 14 : 15,
          marginRight:
            selectedId === PaymentsDateFilterOption.Date_Range ? 60 : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === PaymentsDateFilterOption.Date_Range ? (
        <img src={SVGS.CreateIcon} />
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
