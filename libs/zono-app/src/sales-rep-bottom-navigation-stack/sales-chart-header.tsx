import moment from 'moment';
import {
  DatePickerModal,
  en,
  registerTranslation,
} from 'react-native-paper-dates';
import { DatePickerState } from '../types';
import { Text, TextStyle, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { isDateWithinThisWeek } from '../helpers';
import { StyleProp } from 'react-native';

interface Props {
  datePicker: DatePickerState;
  headerText: string;
  isHideDatePicker?: boolean;
  containerStyles?: StyleProp<TextStyle>;
}

export const SalesChartHeader: React.FC<Props> = ({
  datePicker,
  headerText,
  isHideDatePicker = false,
  containerStyles,
}) => {
  const isThisWeek = false;
  // isDateWithinThisWeek(datePicker.startDate) &&
  // isDateWithinThisWeek(datePicker.endDate);
  registerTranslation('en', en);
  return (
    <>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, containerStyles]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {headerText}
        </Text>
        {!isHideDatePicker &&
          (isThisWeek ? (
            <TouchableOpacity
              style={[globalStyles.flexRowJcCenter]}
              onPress={datePicker.onOpenDatePicker}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.THIS_WEEK}
              </Text>
              <Icon
                type="entypo"
                name="chevron-down"
                size={18}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={datePicker.onOpenDatePicker}>
              <Icon
                name="calendar"
                type="antdesign"
                size={22}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          ))}
      </View>
      <DatePickerModal
        locale="en"
        mode="range"
        visible={datePicker.openDateRange}
        onDismiss={datePicker.onDismiss}
        startDate={moment(datePicker.startDate).toDate()}
        endDate={moment(datePicker.endDate).toDate()}
        onConfirm={datePicker.onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </>
  );
};
