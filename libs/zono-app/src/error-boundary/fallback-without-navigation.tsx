import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import RNExitApp from 'react-native-exit-app';
import { colors, globalStyles } from '../styles';
import { FallbackComponentProps } from './fallback-component';
import { SVGS } from '../assets';
import { Strings } from '../constants';

export const FallbackWithoutNavigation: React.FC<FallbackComponentProps> = ({
  error,
  resetError,
}) => {
  const handleExitApp = () => {
    resetError();
    RNExitApp.exitApp();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.alCentJcCenter,
        globalStyles.pH48,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SVGS.CrashError />
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mT24,
          globalStyles.mB16,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.CRASH_ERROR_MESSAGE}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.textAlignCenter,
          globalStyles.mB36,
          { color: colors['lightTheme'].black },
        ]}
      >
        {`${Strings.ERROR}: ${error.message}`}
      </Text>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={handleExitApp}
        style={[
          globalStyles.pV16,
          { width: '100%' },
          globalStyles.borderRd12,
          globalStyles.alCentJcCenter,
          { backgroundColor: colors['lightTheme'].dimGray },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.EXIT}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
