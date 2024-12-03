import { StyleProp, TextStyle, View } from 'react-native';
import { en, registerTranslation } from 'react-native-paper-dates';
import { colors, globalStyles } from '../styles';
import { DateRangeInString } from '../types';
import moment from 'moment';
import { Text } from '../common';

interface Props {
  headerText: string;
  subHeaderText?: string;
  dateRange?: DateRangeInString;
  containerStyles?: StyleProp<TextStyle>;
}

export const SalesChartHeader: React.FC<Props> = ({
  headerText,
  subHeaderText,
  dateRange,
  containerStyles,
}) => {
  registerTranslation('en', en);
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, containerStyles]}>
      <View>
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
        {subHeaderText && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {subHeaderText}
          </Text>
        )}
        {Boolean(dateRange) && (
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].textPrimaryGrey },
              globalStyles.pT6,
            ]}
          >{`${moment(dateRange.startDate).format('MMM DD, YYYY')} - ${moment(
            dateRange.endDate
          ).format('MMM DD, YYYY')}`}</Text>
        )}
      </View>
    </View>
  );
};
