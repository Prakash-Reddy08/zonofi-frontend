import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface HeaderWithSubProps {
  header: string;
  sub: string;
  subColor?: string;
  subPositionEnd?: boolean;
}
export const HeaderWithSub: React.FC<HeaderWithSubProps> = ({
  header,
  sub,
  subColor = colors['lightTheme'].textPrimary,
  subPositionEnd = true,
}) => {
  return (
    <View
      style={{
        flexDirection: 'column',
        alignItems: subPositionEnd ? 'flex-end' : 'flex-start',
      }}
    >
      <Text
        style={[
          globalStyles.poppinMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium16,
          globalStyles.mT2,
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
