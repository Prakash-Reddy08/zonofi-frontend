import { Image, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { SVGS } from '../assets';

export interface SearchEmptyViewProps {}

export const SearchEmptyView: React.FC<SearchEmptyViewProps> = () => {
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
      <SVGS.Search/>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.NO_RESULTS}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {Strings.SEARCH_USING_DIFF_KEYWORD}
      </Text>
    </View>
  );
};
