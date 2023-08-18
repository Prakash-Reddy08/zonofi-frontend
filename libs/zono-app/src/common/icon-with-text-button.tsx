import { Text, TouchableOpacity, View } from 'react-native';
import { globalStyles } from '../styles';

interface IconWithTextButtonProps {
  text: string;
  textColor: string;
  icon: React.ReactNode;
  iconBackgroundColor: string;
  onPress?: () => void;
}
export const IconWithTextButton: React.FC<IconWithTextButtonProps> = ({
  text,
  textColor,
  icon,
  iconBackgroundColor,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexColumnAlCenter]}
      onPress={onPress}
    >
      <View
        style={[
          globalStyles.borderRd20,
          globalStyles.p10,
          {
            backgroundColor: iconBackgroundColor,
          },
        ]}
      >
        {icon}
      </View>
      <Text
        style={[
          globalStyles.poppinMedium12,
          globalStyles.mT4,
          { color: textColor },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};
