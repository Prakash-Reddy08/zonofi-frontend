import {
  TouchableOpacity,
  View,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface NextActionButtonProps extends TouchableOpacityProps {
  leftText?: string;
  rightActionText: string;
  onNextActionPress: () => void;
  touchableStyle?: ViewStyle;
  showLoader?: boolean;
}

export const NextActionButton: React.FC<NextActionButtonProps> = ({
  leftText = '',
  rightActionText,
  onNextActionPress,
  touchableStyle,
  showLoader = false,
  ...touchableProps
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.pH12,
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV16,
        {
          backgroundColor: colors['lightTheme'].black,
          ...touchableStyle,
        },
      ]}
      onPress={onNextActionPress}
      {...touchableProps}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].white },
        ]}
      >
        {leftText}
      </Text>

      {showLoader ? (
        <ActivityIndicator size={20} color={colors['lightTheme'].white} />
      ) : (
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].white },
            ]}
          >
            {rightActionText}
          </Text>
          <Icon
            type={'evilicon'}
            name={'chevron-right'}
            size={32}
            color={colors['lightTheme'].white}
            style={{ marginTop: -5 }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
