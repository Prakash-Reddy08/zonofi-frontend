import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';

interface SalesTagProps {
  text: string;
}
export const SalesTag: React.FC<SalesTagProps> = ({ text }) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.borderRd4,
        globalStyles.pH7,
        globalStyles.pV4,
        globalStyles.borderSolid,
        {
          borderColor: colors['lightTheme'].grey25Opacity,
        },
      ]}
    >
      <Icon name="sun" type="octicon" color="red" size={8} />
      <Text
        style={[
          globalStyles.poppinSemiBold8,
          globalStyles.mL4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {text}
      </Text>
    </View>
  );
};
