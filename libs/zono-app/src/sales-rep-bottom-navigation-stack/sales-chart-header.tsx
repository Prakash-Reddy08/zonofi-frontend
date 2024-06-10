import { StyleProp, Text, TextStyle, View } from 'react-native';
import { en, registerTranslation } from 'react-native-paper-dates';
import { colors, globalStyles } from '../styles';

interface Props {
  headerText: string;
  containerStyles?: StyleProp<TextStyle>;
}

export const SalesChartHeader: React.FC<Props> = ({
  headerText,
  containerStyles,
}) => {
  registerTranslation('en', en);
  return (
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
    </View>
  );
};
