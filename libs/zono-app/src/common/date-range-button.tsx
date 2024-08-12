import { StyleProp, TouchableOpacity, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import moment from 'moment';
import { Text } from './text';

interface Props {
  onPress: () => void;
  dateRange: {
    startDate: string;
    endDate: string;
  };
  containerStyle?: StyleProp<ViewStyle>;
}

export const DateRangeButton: React.FC<Props> = ({
  onPress,
  dateRange,
  containerStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.borderRd20,
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.p6,
        globalStyles.pH14,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].black,
          backgroundColor: colors['lightTheme'].white,
        },
        containerStyle,
      ]}
    >
      <SVGS.CalendarIcon />
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].black,
          },
        ]}
      >
        {' '}
        {Strings.DATE_X.replace(
          'X',
          `${moment(dateRange.startDate).format('MMMM D')} - ${moment(
            dateRange.endDate
          ).format('MMMM D')}`
        )}
      </Text>
    </TouchableOpacity>
  );
};
