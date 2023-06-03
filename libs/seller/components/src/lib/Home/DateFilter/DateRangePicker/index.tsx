import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SVGS } from '../../../Assets';
import { HomeDateFilterOption } from '../../types/enum';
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
      {selectedId === HomeDateFilterOption.Date_Range && (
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
            selectedId === HomeDateFilterOption.Date_Range
              ? theme.text.secondary
              : theme.text.primary,
          fontFamily: 'Fira Sans',
          fontSize:
            selectedId === HomeDateFilterOption.Date_Range
              ? 14
              : 15,
          marginRight:
            selectedId === HomeDateFilterOption.Date_Range ? '15%' : 0,
        }}
      >
        {placeholder}
      </Text>
      {selectedId === HomeDateFilterOption.Date_Range ? (
        <TouchableOpacity
          onPress={() => {
            getDateSelectedId(HomeDateFilterOption.Date_Range);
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
