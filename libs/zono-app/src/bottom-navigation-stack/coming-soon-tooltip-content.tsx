import { Strings } from '../constants';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

export const ComingSoonTooltipContent: React.FC = () => {
  return (
    <Text
      style={[
        globalStyles.poppinSemiBold14,
        globalStyles.textAlignCenter,
        { color: colors['lightTheme'].textTertiary },
      ]}
    >
      {Strings.COMING_SOON.toUpperCase()}
    </Text>
  );
};
