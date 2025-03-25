import React from 'react';
import { BackHandler, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import RNExitApp from 'react-native-exit-app';

export const FallbackScreen: React.FC = () => {
  const fallbackRedirect = () => {
    RNExitApp.exitApp();
  };

  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        RNExitApp.exitApp();
        return true;
      }
    );
    return () => backHandler.remove();
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.alCentJcCenter,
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
        The app has encountered an unexpected error and needs to close. Please
        exit the app and try again.
      </Text>
      <TouchableOpacity onPress={fallbackRedirect}>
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
