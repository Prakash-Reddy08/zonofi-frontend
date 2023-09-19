import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';

interface HeaderWithSubProps {
  header: string;
  sub: string;
  headerColor?: string;
  subColor?: string;
  subPositionEnd?: boolean;
  headerFontStyle?: StyleProp<TextStyle>;
  subFontStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  headerColor = colors['lightTheme'].textSecondary,
  subColor = colors['lightTheme'].textPrimary,
  subPositionEnd = true,
  headerFontStyle = globalStyles.poppinMedium12,
  subFontStyle = globalStyles.poppinMedium16,
  containerStyle,
}) => {
  return (
    <View style={[globalStyles.flexColumn, containerStyle]}>
      <Text
        style={[
          headerFontStyle,
          {
            color: headerColor,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={[
          subFontStyle,
          globalStyles.mT2,
          {
            alignSelf: subPositionEnd ? 'flex-end' : 'flex-start',
          },
          {
            color: subColor,
          },
        ]}
      >
        {sub}
      </Text>
    </View>
  );
};
