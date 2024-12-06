import React from 'react';
import { BackHandler, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import RNExitApp from 'react-native-exit-app';

interface FallbackScreenProps {}
export const FallbackScreen: React.FC<FallbackScreenProps> = () => {
  const fallbackRedirect = () => {};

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
      <TouchableOpacity onPress={fallbackRedirect}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          fallback screen
        </Text>
      </TouchableOpacity>
    </View>
  );
};
