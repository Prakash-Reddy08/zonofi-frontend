import {
  authenticate,
  getIsAuthenticated,
  useAppSelector,
  updateNotificationAvailable,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AsyncStorageKeys,
  LOTTIE,
  PoweredBy,
  SVGS,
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
import { check, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

export const SplashScreen: React.FC<RootStackNavProps<'SplashScreen'>> = ({
  navigation,
}) => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [showIntroScreens, setShowIntroScreens] = React.useState(false);
  const [animationFinished, setAnimationFinished] = React.useState(false);

  const dispatch = useDispatch();

  React.useEffect(() => {
    getData();
  }, []);

  const checkNotificationPermission = async () => {
    check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            dispatch(updateNotificationAvailable(true));
            break;
          case RESULTS.DENIED:
            dispatch(updateNotificationAvailable(false));
            break;
          case RESULTS.LIMITED:
            dispatch(updateNotificationAvailable(false));
            break;
          case RESULTS.BLOCKED:
            dispatch(updateNotificationAvailable(false));
            break;
          case RESULTS.GRANTED:
            dispatch(updateNotificationAvailable(true));
            break;
        }
      })
      .catch((error) => {
        // error
      });
  };

  useFocusEffect(
    React.useCallback(() => {
      checkNotificationPermission();
    }, [])
  );

  React.useEffect(() => {
    if (animationFinished) {
      if (isAuthenticated) {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
          screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
        });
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

  return (
    <LinearGradient
      colors={[
        colors['lightTheme'].persianBlue,
        colors['lightTheme'].lavenderBlue,
        colors['lightTheme'].white,
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 0.7 }}
      style={[globalStyles.flex1, globalStyles.alignItemsCenter]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].persianBlue} />
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posLeft0,
          globalStyles.posRight0,
          globalStyles.posTop0,
          globalStyles.width100,
          globalStyles.height100,
        ]}
      >
        <SVGS.ConnectedDots
          width={ACTUAL_WIDTH}
          height={ACTUAL_HEIGHT}
          viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
        />
      </View>
      <View style={[globalStyles.flex80Percent]} />

      <View style={[globalStyles.flex1]}>
        <LottieView
          source={LOTTIE.PharmLogo}
          loop={false}
          autoPlay
          speed={0.6}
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
        <View style={[globalStyles.mH24]}>
          <ProgressBar
            progress={0.5}
            indeterminate
            color={colors['lightTheme'].persianBlue}
            style={[globalStyles.borderRd8]}
          />
        </View>
      </View>
      <PoweredBy
        containerStyle={[
          globalStyles.flexRowAlCenter,
          globalStyles.alignSelfCenter,
        ]}
        textStyle={[
          globalStyles.poppinMedium14,
          globalStyles.mR4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      />
    </LinearGradient>
  );
};
