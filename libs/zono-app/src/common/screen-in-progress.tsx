import { Image, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { SVGS } from '../assets';

export interface Props {}

export const ScreenProgressView: React.FC<Props> = () => {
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
      <SVGS.Search />
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          { color: colors['lightTheme'].black },
        ]}
      >
        {'In Progress'}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {'This tab is under development pls check after some time'}
      </Text>
    </View>
  );
};
