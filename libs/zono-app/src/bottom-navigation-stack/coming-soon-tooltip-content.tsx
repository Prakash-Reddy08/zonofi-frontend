import { Text } from '../common';
import { Strings } from '../locales';
import { colors, globalStyles } from '../styles';

export const ComingSoonTooltipContent: React.FC = () => {
  return (
    <Text
      style={[
        globalStyles.ttHovesDemiBold14,
        globalStyles.textAlignCenter,
        { color: colors['lightTheme'].textTertiary },
      ]}
    >
      {Strings.COMING_SOON.toUpperCase()}
    </Text>
  );
};
