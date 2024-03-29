import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import { DatePickerState } from '../types';
import { Text, View } from 'react-native';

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
      <View>
        <Text>{headerText}</Text>
        <Text>This Week</Text>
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
