import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import { DatePickerState } from '../types';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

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
              color: '#2C3E5D',
            },
          ]}
        >
          {headerText}
        </Text>
        <Text style={[globalStyles.ttHovesMedium14, { color: '#000000' }]}>
          {Strings.THIS_WEEK}
        </Text>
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
