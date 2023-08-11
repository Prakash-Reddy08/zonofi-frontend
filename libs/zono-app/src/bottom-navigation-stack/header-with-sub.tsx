import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface HeaderWithSubProps {
  header: string;
  sub: string;
  subColor?: string;
  subPositionEnd?: boolean;
  headerFontStyle?: Object;
  subFontStyle?: Object;
  containerStyle?: Object[];
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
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
            color: colors['lightTheme'].textSecondary,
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
