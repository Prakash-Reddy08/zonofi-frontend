import React from 'react';
import { View, Text, TouchableOpacity, BackHandler } from 'react-native';
import RNExitApp from 'react-native-exit-app';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';

export type FallbackComponentProps = { error: Error; resetError: () => void };

export const FallbackComponent: React.FC<FallbackComponentProps> = ({
  error,
  resetError,
}) => {
  const navigation = useNavigation();
  const isNavigationAvailable = navigation && navigation.canGoBack();

  const handleExitApp = () => {
    resetError();
    RNExitApp.exitApp();
  };

  const handleGoBack = () => {
    resetError();
    if (isNavigationAvailable) {
      navigation.goBack();
    } else {
      BackHandler.exitApp();
    }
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
      {isNavigationAvailable && (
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
      )}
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
