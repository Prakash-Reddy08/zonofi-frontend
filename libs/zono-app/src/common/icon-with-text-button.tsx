import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface IconWithTextButtonProps {
  text: string;
  textColor: string;
  icon: React.ReactNode;
  iconBackgroundColor: string;
  onPress?: () => void;
  disabled?: boolean;
}
export const IconWithTextButton: React.FC<IconWithTextButtonProps> = ({
  text,
  textColor,
  icon,
  iconBackgroundColor,
  onPress,
  disabled,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexColumnAlCenter, { opacity: disabled ? 0.3 : 1 }]}
      onPress={onPress}
      disabled={disabled}
    >
      <View
        style={[
          globalStyles.borderRd20,
          globalStyles.p10,
          {
            backgroundColor: disabled
              ? colors['lightTheme'].grey25Opacity
              : iconBackgroundColor,
          },
        ]}
      >
        {icon}
      </View>
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          globalStyles.mT4,
          { color: disabled ? colors['lightTheme'].grey : textColor },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};
