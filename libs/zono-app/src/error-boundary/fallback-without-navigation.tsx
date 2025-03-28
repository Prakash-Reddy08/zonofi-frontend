import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import RNExitApp from 'react-native-exit-app';
import { colors, globalStyles } from '../styles';
import { FallbackComponentProps } from './fallback-component';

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
        globalStyles.pH16,
        {
          backgroundColor: colors['lightTheme'].green10,
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          {
            color: colors['lightTheme'].primaryTextBlack,
            marginBottom: 20,
            textAlign: 'center',
          },
        ]}
      >
        The app has encountered an unexpected error. You can either go back or
        exit the app and try again.
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          {
            color: colors['lightTheme'].primaryTextBlack,
            marginBottom: 20,
            textAlign: 'center',
          },
        ]}
      >
        Error: {error.message}
      </Text>
      <TouchableOpacity onPress={handleExitApp}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
              textDecorationLine: 'underline',
            },
          ]}
        >
          Exit App
        </Text>
      </TouchableOpacity>
    </View>
  );
};
