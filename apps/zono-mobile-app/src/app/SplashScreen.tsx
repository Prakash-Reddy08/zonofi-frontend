import {
  authenticate,
  getIsAuthenticated,
  getUserData,
  store,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AppName,
  AsyncStorageKeys,
  InviteUserType,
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
import { checkNotifications, RESULTS } from 'react-native-permissions';
import UltimateConfig from 'react-native-ultimate-config';

export const SplashScreen: React.FC<RootStackNavProps<'SplashScreen'>> = ({
  navigation,
}) => {
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [showIntroScreens, setShowIntroScreens] = React.useState(false);
  const [animationFinished, setAnimationFinished] = React.useState(false);
  const isPharmConnect = UltimateConfig.APP == AppName.PHARMCONNECT;
  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  
  // const isSalesRoleEnabled =
  //   getUserData(store.getState())?.inviteUserType === InviteUserType.SALES;

  React.useEffect(() => {
    getData();
  }, []);

  const navigateToPrincipalSelectionScreen = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
      screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
    });
  };

  const navigateToZonoDistributorHomeScreen = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
      screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
    });
  };

  const checkNotificationPermission = async () => {
    checkNotifications()
      .then(({ status, settings }) => {
        switch (status) {
          case RESULTS.GRANTED:
            //@ts-ignore
            isPharmConnect
              ? navigateToPrincipalSelectionScreen()
              : navigateToZonoDistributorHomeScreen();
            break;
          default:
            //@ts-ignore
            navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
              screen: ZONOAPPROUTES.NOTIFICATION_ENABLE_SCREEN,
            });
            break;
        }
      })
      .catch((err) => console.log(err));
  };

  React.useEffect(() => {
    if (animationFinished) {
      if (isAuthenticated) {
        if (isSalesOrPricipal) {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SIDE_DRAWER_STACK, {
            screen: ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP,
          });
        } else {
          checkNotificationPermission();
        }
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
      >
        {UltimateConfig.APP === AppName.PHARMCONNECT && (
          <SVGS.ConnectedDots
            width={ACTUAL_WIDTH}
            height={ACTUAL_HEIGHT}
            viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
          />
        )}
      </View>
      <View
        style={[
          UltimateConfig.APP === AppName.PHARMCONNECT
            ? globalStyles.flex80Percent
            : globalStyles.flex50Percent,
        ]}
      />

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
        <View
          style={[
            globalStyles.mH24,
            UltimateConfig.APP === AppName.ZONO_DIGITAL && globalStyles.mT40,
          ]}
        >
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
        textStyle={[
          UltimateConfig.APP === AppName.PHARMCONNECT
            ? globalStyles.poppinMedium14
            : globalStyles.poppinRegular10,
          globalStyles.mR4,
          { color: colors['lightTheme'].textPrimary },
        ]}
      />
    </LinearGradient>
  );
};
