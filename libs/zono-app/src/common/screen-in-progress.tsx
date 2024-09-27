import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Text } from './text';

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
          globalStyles.ttHovesDemiBold16,
          { color: colors['lightTheme'].black },
        ]}
      >
        {'In Progress'}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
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
