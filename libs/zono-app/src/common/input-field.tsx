import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface InputField {
  label: string;
  value: string;
}

export const InputField: React.FC<InputField> = ({ label, value }) => {
  return (
    <View style={[globalStyles.m16]}>
      <Text
        style={[
          globalStyles.poppinMedium12,
          { color: colors['lightTheme'].mediumGrey },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          globalStyles.poppinRegular16,
          { color: colors['lightTheme'].charcoal },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};
