import React, { useEffect } from 'react';
import { InteractionManager, View } from 'react-native';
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

  useFocusEffect(
    React.useCallback(() => {
      InteractionManager.runAfterInteractions(() => {
        getData();
        getMaybeLater();
      });
    }, [])
  );

  const navigateToHomeScreen = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
      screen: ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK,
    });
  };

  const checkNotificationPermission = async () => {
    if (maybeLaterPressed) {
      navigateToHomeScreen();
    } else {
      checkNotifications()
        .then(({ status }) => {
          switch (status) {
            case RESULTS.GRANTED:
              navigateToHomeScreen();
              break;
            default:
              navigation.navigate(ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN);
              break;
          }
        })
        .catch((err) => console.log(err));
    }
  };

  useEffect(() => {
    setTimeout(() => {
      if (isAuthenticated) {
        checkNotificationPermission();
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.AUTH_STACK, {
          screen: showIntroScreens
            ? ZONOAPPROUTES.ONBOARDING_SCREEN
            : ZONOAPPROUTES.LOGIN_SCREEN,
        });
      }
    }, 300);
  }, [isAuthenticated, showIntroScreens]);

  const getData = async () => {
    try {
      const value = await getDataFromAsyncStorage(
        AsyncStorageKeys.HIDEINTROSCREENS
      );
      if (value !== null) {
        setShowIntroScreens(false);
      } else {
        setShowIntroScreens(true);
      }
    } catch (e) {
      //
    }
  };

  const getMaybeLater = async () => {
    const myabePressed = await getDataFromAsyncStorage(
      AsyncStorageKeys.MAYBELATERPRESSED
    );
    setMaybeLaterPressed(myabePressed === 'true');
  };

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
