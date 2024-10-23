import {
  authenticate,
  getIsAuthenticated,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AsyncStorageKeys,
  InviteUserType,
  LOTTIE,
  PoweredBy,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
} from '@zonofi/zono-app';
import LottieView from 'lottie-react-native';
import React from 'react';
import { StatusBar, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ProgressBar } from 'react-native-paper';
import { RootStackNavProps } from '../navigation';
import { checkNotifications, RESULTS } from 'react-native-permissions';
import { useFocusEffect } from '@react-navigation/native';

export const SplashScreen: React.FC<RootStackNavProps<'SplashScreen'>> = ({
  navigation,
}) => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [showIntroScreens, setShowIntroScreens] = React.useState(false);
  const [maybeLaterPressed, setMaybeLaterPressed] = React.useState(false);
  const [animationFinished, setAnimationFinished] = React.useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  useFocusEffect(
    React.useCallback(() => {
      getData();
      getMaybeLater();
    }, [])
  );

  const navigateToSalesHomeScreen = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
      screen: ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP,
    });
  };

  const navigateToZonoDistributorHomeScreen = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
      screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    });
  };

  const checkNotificationPermission = async () => {
    if (maybeLaterPressed) {
      if (isNotDistributor) {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
          screen: ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP,
        });
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
          screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
        });
      }
    } else {
      checkNotifications()
        .then(({ status, settings }) => {
          switch (status) {
            case RESULTS.GRANTED:
              //@ts-ignore
              isNotDistributor
                ? navigateToSalesHomeScreen()
                : navigateToZonoDistributorHomeScreen();
              break;
            default:
              //@ts-ignore
              navigation.navigate(ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN);
              break;
          }
        })
        .catch((err) => console.log(err));
    }
  };

  React.useEffect(() => {
    if (animationFinished) {
      if (isAuthenticated) {
        checkNotificationPermission();
      } else {
        if (showIntroScreens) {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.AUTH_STACK, {
            screen: ZONOAPPROUTES.ONBOARDING_SCREEN,
          });
        } else {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.AUTH_STACK, {
            screen: ZONOAPPROUTES.LOGIN_SCREEN,
          });
        }
      }
    }
  }, [animationFinished, showIntroScreens]);

  const onAnimationFinish = () => {
    setAnimationFinished(!animationFinished);
  };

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
    } catch (e) {}
  };

  const getMaybeLater = async () => {
    const myabePressed = await getDataFromAsyncStorage(
      AsyncStorageKeys.MAYBELATERPRESSED
    );
    setMaybeLaterPressed(myabePressed === 'true');
  };

  return (
    <LinearGradient
      colors={Object.values(
        colors['lightTheme'].splashScreen.backgroundGradient
      )}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 0.7 }}
      style={[globalStyles.flex1, globalStyles.alignItemsCenter]}
    >
      <StatusBar translucent backgroundColor={'transparent'} />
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
        <LottieView
          source={LOTTIE.Logo}
          loop={false}
          autoPlay
          speed={0.6}
          duration={1000}
          progress={0.6}
          onAnimationFinish={onAnimationFinish}
          key={`${Math.random() * 123}-${authenticate}`}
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
    </LinearGradient>
  );
};
