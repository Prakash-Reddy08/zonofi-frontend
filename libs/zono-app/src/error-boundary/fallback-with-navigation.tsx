import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import RNExitApp from 'react-native-exit-app';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';

export const FallbackWithNavigation: React.FC = () => {
  const navigation = useNavigation();

  const handleExitApp = () => {
    RNExitApp.exitApp();
  };

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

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
        The app has encountered an unexpected error. You can either go back or
        exit the app and try again.
      </Text>
      <TouchableOpacity onPress={handleGoBack} style={{ marginBottom: 10 }}>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].primaryTextBlack,
              textDecorationLine: 'underline',
            },
          ]}
        >
          Go Back
        </Text>
      </TouchableOpacity>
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
