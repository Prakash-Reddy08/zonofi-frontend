import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

interface ChartHeaderProps {
  headerText: string;
  label1?: string;
  label2?: string;
  dateRange?: string;
}

export const ChartHeader: React.FC<ChartHeaderProps> = ({
  headerText,
  label1,
  label2,
  dateRange = 'Jan 2024 - June 2024',
}) => {
  return (
    <View style={{ backgroundColor: colors['lightTheme'].white }}>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].black },
          ]}
        >
          {headerText}
        </Text>
        <TouchableOpacity style={[globalStyles.flexRow]}>
          <Text
            style={[
              globalStyles.poppinMedium12,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {dateRange}
          </Text>
          <Icon
            type={'entypo'}
            name={'chevron-thin-down'}
            size={14}
            color={colors['lightTheme'].grey}
            style={[globalStyles.pH4]}
          />
        </TouchableOpacity>
      </View>
      {label1 && label2 && (
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.pH12,
            globalStyles.gap6,
            globalStyles.pB12,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinRegular12,
              { color: colors['lightTheme'].vividCerulean },
            ]}
          >
            {label1}
          </Text>
          <Text
            style={[
              globalStyles.poppinRegular12,
              { color: colors['lightTheme'].grey75Opacity },
            ]}
          >
            {label2}
          </Text>
        </View>
      )}
    </View>
  );
};
