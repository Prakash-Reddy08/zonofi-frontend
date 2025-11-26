import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';
import { Text, TextInput } from '../../common';
import { Dropdown } from 'react-native-element-dropdown';
import { ACTUAL_WIDTH } from '../../constants';
import { InputKeyboardType } from '../../types';
import { onlyDigits } from '@zonofi/common';

const monthlyRecurrence_DayOptions = [
  {
    key: 'on_day',
    title: 'On Day',
    description: 'Repeat on a specific day of the month (e.g., 1st, 15th).',
  },
  {
    key: 'on_the',
    title: 'On The',
    description:
      'Repeat on a specific week and day of the month (e.g., first Monday).',
  },
];

const recurrenceDays_Monthly = [
  { label: 'First', value: 'FIRST' },
  { label: 'Second', value: 'SECOND' },
  { label: 'Third', value: 'THIRD' },
  { label: 'Fourth', value: 'FOURTH' },
  { label: 'Last', value: 'LAST' },
];

const recurrenceDaysBy_Week_Monthly = [
  { label: 'Sunday', value: 'Sunday' },
  { label: 'Monday', value: 'Monday' },
  { label: 'Tuesday', value: 'Tuesday' },
  { label: 'Wednesday', value: 'Wednesday' },
  { label: 'Thursday', value: 'Thursday' },
  { label: 'Friday', value: 'Friday' },
  { label: 'Saturday', value: 'Saturday' },
];

const monthlyRecurrence_DropdownOptions = [
  {
    key: 'weekNumber',
    data: recurrenceDays_Monthly,
  },
  {
    key: 'dayOfWeek',
    data: recurrenceDaysBy_Week_Monthly,
  },
];

interface CampaignMonthlyRecurrenceCardProps {
  monthlyRecurrenceDayType: string;
  onMonthlyRecurrenceType: (type: string) => void;
  onMonthlyRecurrenceDropDown: (
    key: string,
    item: { label: string; value: string }
  ) => void;
  dropDownvalue: {
    weekNumber: string;
    dayOfWeek: string;
  };
  onChangeMonthInput: (item: string) => void;
  monthlyInput: string;
}

export const CampaignMonthlyRecurrenceCard: React.FC<
  CampaignMonthlyRecurrenceCardProps
> = ({
  monthlyRecurrenceDayType,
  onMonthlyRecurrenceType,
  onMonthlyRecurrenceDropDown,
  onChangeMonthInput,
  dropDownvalue,
  monthlyInput,
}) => {
  return (
    <View style={[globalStyles.gap16, globalStyles.mT16]}>
      {monthlyRecurrence_DayOptions.map((option) => {
        const isSelected = monthlyRecurrenceDayType === option.key;

        return (
          <TouchableOpacity
            activeOpacity={0.7}
            key={option.key}
            style={[
              globalStyles.p12,
              globalStyles.borderWidth1,
              globalStyles.borderRd8,
              { borderColor: colors['lightTheme'].textSecondary },
            ]}
            onPress={() => onMonthlyRecurrenceType(option.key)}
          >
            <View style={[globalStyles.flexRow]}>
              <Icon
                type={'material'}
                name={isSelected ? 'radio-button-on' : 'radio-button-off'}
                color={
                  isSelected
                    ? colors['lightTheme'].black
                    : colors['lightTheme'].dimGray
                }
                size={22}
              />
              <View style={[globalStyles.mL8]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {option.title}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    {
                      color: colors['lightTheme'].dimGray,
                      maxWidth: ACTUAL_WIDTH * 0.65,
                    },
                  ]}
                >
                  {option.description}
                </Text>
              </View>
            </View>
            {isSelected && option.key === 'on_day' && (
              <TextInput
                style={[
                  globalStyles.height50,
                  globalStyles.borderWidth1,
                  globalStyles.borderRd8,
                  globalStyles.pH12,
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL32,
                  globalStyles.mT16,
                  {
                    borderColor: colors['lightTheme'].textSecondary,
                    color: colors['lightTheme'].black,
                  },
                ]}
                placeholder="Enter count"
                placeholderTextColor={'#00000066'}
                value={monthlyInput}
                onChangeText={onChangeMonthInput}
                keyboardType={InputKeyboardType.NUMBER}
                validateInput={onlyDigits}
              />
            )}

            {isSelected && option.key === 'on_the' && (
              <View style={[globalStyles.mL32]}>
                {monthlyRecurrence_DropdownOptions.map((opt) => (
                  <View
                    key={opt.key}
                    style={[
                      globalStyles.borderRd8,
                      globalStyles.borderWidth1,
                      globalStyles.flex1,
                      globalStyles.mT16,
                      { borderColor: colors['lightTheme'].textSecondary },
                    ]}
                  >
                    <Dropdown
                      data={opt.data}
                      labelField="label"
                      valueField="value"
                      value={dropDownvalue[opt.key]}
                      onChange={(item) =>
                        onMonthlyRecurrenceDropDown(opt.key, item)
                      }
                      style={[globalStyles.height47, globalStyles.pH12]}
                      itemTextStyle={{
                        fontFamily: globalStyles.ttHovesMedium16.fontFamily,
                        color: colors['lightTheme'].black,
                      }}
                      selectedTextStyle={{
                        fontFamily: globalStyles.ttHovesMedium16.fontFamily,
                        color: colors['lightTheme'].black,
                      }}
                      activeColor={colors['lightTheme'].snowColor}
                      containerStyle={{
                        borderRadius: 8,
                        backgroundColor: colors['lightTheme'].white,
                      }}
                      placeholder=""
                    />
                  </View>
                ))}
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
