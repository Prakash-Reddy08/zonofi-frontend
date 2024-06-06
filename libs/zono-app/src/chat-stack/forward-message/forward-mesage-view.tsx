import { View, Text } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';

export const ForwardMessageView = () => {
  return (
    <View style={[globalStyles.flexRow]}>
      <SVGS.ForwardGray />
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          {
            color: colors['lightTheme'].textSecondary,
            fontStyle: 'italic',
          },
        ]}
      >
        {Strings.FORWARDED}{' '}
      </Text>
    </View>
  );
};
