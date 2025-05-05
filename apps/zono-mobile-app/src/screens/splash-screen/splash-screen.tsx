import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import { getIsAuthenticated, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AsyncStorageKeys,
  PoweredBy,
  SVGS,
  ScreenWrapper,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
} from '@zonofi/zono-app';
import { ProgressBar } from 'react-native-paper';
import { RootStackNavProps } from '@zonofi/zono-app';
import { checkNotifications, RESULTS } from 'react-native-permissions';
import { useFocusEffect } from '@react-navigation/native';

export const SplashScreen: React.FC<RootStackNavProps<'SplashScreen'>> = ({
  navigation,
}) => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [showIntroScreens, setShowIntroScreens] = React.useState(false);
  const [maybeLaterPressed, setMaybeLaterPressed] = React.useState(false);

  const fetchData = useCallback(async () => {
    try {
      const hideIntroScreens = await getDataFromAsyncStorage(
        AsyncStorageKeys.HIDEINTROSCREENS
      );
      setShowIntroScreens(hideIntroScreens === null);

      const maybeLater = await getDataFromAsyncStorage(
        AsyncStorageKeys.MAYBELATERPRESSED
      );
      setMaybeLaterPressed(maybeLater === 'true');
    } catch (error) {
      console.error('Error fetching data from AsyncStorage:', error);
    }
  }, []);

  // Navigate to the appropriate screen
  const navigateToHomeScreen = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
      screen: ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK,
    });
  };

  const handleNotificationPermission = async () => {
    if (maybeLaterPressed) {
      navigateToHomeScreen();
      return;
    }

    try {
      const { status } = await checkNotifications();
      if (status === RESULTS.GRANTED) {
        navigateToHomeScreen();
      } else {
        navigation.navigate(ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN);
      }
    } catch (error) {
      console.error('Error checking notification permissions:', error);
      navigateToHomeScreen();
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      handleNotificationPermission();
    } else {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.AUTH_STACK, {
        screen: showIntroScreens
          ? ZONOAPPROUTES.ONBOARDING_SCREEN
          : ZONOAPPROUTES.LOGIN_SCREEN,
      });
    }
  }, [isAuthenticated, showIntroScreens, maybeLaterPressed]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  return (
    <ScreenWrapper containerStyle={[globalStyles.alignItemsCenter]}>
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft0,
          globalStyles.posRight0,
          globalStyles.posTop0,
          globalStyles.width100,
          globalStyles.height100,
        ]}
      ></View>
      <View style={[globalStyles.flex50Percent]} />
      <View style={[globalStyles.flex1]}>
        <SVGS.Logo
          style={[
            {
              height: ACTUAL_HEIGHT * 0.2,
              width: ACTUAL_WIDTH * 0.6,
            },
            globalStyles.alignSelfCenter,
          ]}
        />
        <View style={[globalStyles.mH24, globalStyles.mT40]}>
          <ProgressBar
            progress={0.5}
            indeterminate
            color={colors['lightTheme'].black}
            style={[globalStyles.borderRd8]}
          />
        </View>
      </View>
      <PoweredBy
        containerStyle={[
          globalStyles.flexRowAlCenter,
          globalStyles.alignSelfCenter,
        ]}
      />
    </ScreenWrapper>
  );
};
