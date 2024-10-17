import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Text } from '../common';

interface ZinsTooltipContentProps {
  zins: boolean;
}

const WIDTH = 150;
const HEIGHT = 100;

export const ZinsTooltipContent: React.FC<ZinsTooltipContentProps> = ({
  zins,
}) => {
  return (
    <View
      style={[
        globalStyles.p10,
        globalStyles.elevatedBackdrop,
        {
          backgroundColor: colors['lightTheme'].secondary,
          shadowColor: colors['lightTheme'].black,
          width: WIDTH,
          height: HEIGHT,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesBold16,
          globalStyles.mV2,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.ZINS_TEXT}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].cherryRed },
        ]}
      >
        {zins ? Strings.APPLIED : Strings.NOT_APPLIED}
      </Text>
      <Text
        numberOfLines={4}
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {zins ? Strings.ZINS_APPLIED_VALUE : Strings.ZINS_NOT_APPLIED_VALUE}
      </Text>
    </View>
  );
};
