import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface NextActionButtonProps {
  leftText?: string;
  rightActionText: string;
  onNextActionPress: () => void;
  showLoader?: boolean;
}

export const NextActionButton: React.FC<NextActionButtonProps> = (props) => {
  const {
    leftText = '',
    rightActionText,
    onNextActionPress,
    showLoader = false,
  } = props;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.pL12,
        globalStyles.pR16,
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        showLoader ? globalStyles.pV18 : globalStyles.pV16,
        { backgroundColor: colors['lightTheme'].black },
      ]}
      onPress={onNextActionPress}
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
        <ActivityIndicator size={'small'} color={colors['lightTheme'].white} />
      ) : (
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.mR4,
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
            style={{ marginTop: -4 }}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
