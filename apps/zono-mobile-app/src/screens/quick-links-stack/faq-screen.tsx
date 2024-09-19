import { Strings, Text, colors, globalStyles } from '@zonofi/zono-app';
import { View } from 'react-native';

interface FAQScreenProps {}

export const FAQScreen: React.FC<FAQScreenProps> = () => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.m8,
        globalStyles.borderRd8,
        globalStyles.p12,
        globalStyles.flexColAlCenterJcCenter,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.COMMING_SOON}
      </Text>
    </View>
  );
};
