import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';

const ICON_SIZE = 70;
export const SearchEmptyView: React.FC = ({}) => {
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
      <Icon
        name="magnify-remove-outline"
        type="material-community"
        size={ICON_SIZE}
      />
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          { color: colors['lightTheme'].black },
        ]}
      >
        No Results
      </Text>
      <Text>Please try using different keyword</Text>
    </View>
  );
};
