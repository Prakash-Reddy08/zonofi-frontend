import React from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { ZONOAPPROUTES } from '../../constants';

interface PaymentFooterDualButtonProps {
  leftTitle: string;
  rightTitle: string;
  onLeftPress: () => void;
  onRightPress: () => void;
  leftLoader?: boolean;
  rightLoader?: boolean;
  screen?: string;
}

export const PaymentFooterDualButton: React.FC<
  PaymentFooterDualButtonProps
> = ({
  leftTitle,
  rightTitle,
  onLeftPress,
  onRightPress,
  leftLoader,
  rightLoader,
  screen = '',
}) => {
  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.posBottom12,
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.posLeft16,
        globalStyles.posRight16,
        { gap: 8 },
      ]}
    >
      {/* Reject Button */}
      {screen !== ZONOAPPROUTES.DAYBOOK_SCREEN && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onLeftPress}
          style={[
            globalStyles.flexRowAlCenterJcCenter,
            globalStyles.borderRd12,
            globalStyles.pV12,
            globalStyles.pH14,
            globalStyles.flex1,
            { backgroundColor: colors.lightTheme.red70Opacity },
          ]}
          disabled={leftLoader}
        >
          {leftLoader ? (
            <ActivityIndicator
              color={colors['lightTheme'].white}
              size={'small'}
              style={[globalStyles.pV4]}
            />
          ) : (
            <>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors.lightTheme.white },
                ]}
              >
                {leftTitle}
              </Text>
              <Icon
                type="material-community"
                name="close"
                color={colors.lightTheme.white}
                size={26}
                style={[globalStyles.mR8, { marginTop: 1 }]}
              />
            </>
          )}
        </TouchableOpacity>
      )}

      {/* Accept Button */}
      <LinearGradient
        colors={Object.values(colors.lightTheme.shadowGreenGradient)}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
        style={[
          globalStyles.flex1,
          globalStyles.alignSelfCenter,
          globalStyles.borderRd12,
          globalStyles.pH14,
          { paddingVertical: 11 },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onRightPress}
          style={[globalStyles.flexRowAlCenterJcCenter]}
          disabled={rightLoader}
        >
          {rightLoader ? (
            <ActivityIndicator
              color={colors['lightTheme'].white}
              size={'small'}
              style={[globalStyles.pV4]}
            />
          ) : (
            <>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  { color: colors.lightTheme.white },
                ]}
              >
                {rightTitle}
              </Text>
              <Icon
                type="feather"
                name="chevron-right"
                color={colors.lightTheme.white}
                size={28.5}
                style={[globalStyles.mR8, { marginTop: 1 }]}
              />
            </>
          )}
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};
