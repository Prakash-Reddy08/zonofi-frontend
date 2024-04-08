import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import { DatePickerState } from '../types';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';

interface Props {
  datePicker: DatePickerState;
  headerText: string;
}

export const SalesChartHeader: React.FC<Props> = ({
  datePicker,
  headerText,
}) => {
  return (
    <>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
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
        <View style={[globalStyles.flexRowJcCenter]}>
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
        </View>
      </View>
      <DatePickerModal
        locale="en"
        mode="range"
        visible={datePicker.openDateRange}
        onDismiss={datePicker.onDismiss}
        startDate={moment(datePicker.startDate).toDate()}
        endDate={moment(datePicker.endDate).toDate()}
        onConfirm={datePicker.onConfirm}
        saveLabel="save"
        label="Select Range"
      />
    </>
  );
};
