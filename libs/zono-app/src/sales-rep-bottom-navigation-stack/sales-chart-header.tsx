import { StyleProp, Text, TextStyle, View } from 'react-native';
import { en, registerTranslation } from 'react-native-paper-dates';
import { colors, globalStyles } from '../styles';

interface Props {
  headerText: string;
  subHeaderText?: string;
  containerStyles?: StyleProp<TextStyle>;
}

export const SalesChartHeader: React.FC<Props> = ({
  headerText,
  subHeaderText,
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
              globalStyles.ttHovesMedium10,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {subHeaderText}
          </Text>
        )}
      </View>
    </View>
  );
};
