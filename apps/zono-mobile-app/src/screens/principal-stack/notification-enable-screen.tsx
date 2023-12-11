import React from 'react';
import { AuthStackNavProps, PrincipalStackNavProps } from '../../navigation';
import {
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import {
  AsyncStorageKeys,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  OnboardingSlide,
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  storeDataInAsyncStorage,
} from '@zonofi/zono-app';
import Swiper from 'react-native-swiper';
import {
  PERMISSIONS,
  request,
  NotificationSettings,
  RESULTS,
  check,
} from 'react-native-permissions';
import {
  updateNotificationAvailable,
  getNotificationAvailable,
  useAppSelector,
  dispatch,
} from '@zonofi/seller-rtk-store';

const IMAGE_HEIGHT = ACTUAL_HEIGHT * 0.2;
const IMAGE_WIDTH = ACTUAL_WIDTH * 0.5;

export const NotificationEnableScreen: React.FC<
  PrincipalStackNavProps<'NotificationEnableScreen'>
> = ({ navigation }) => {
  const notificationStatus = useAppSelector(getNotificationAvailable);

  const openSettings = () => {
    Linking.openSettings();
  };

  const showAlert = () => {
    Alert.alert(
      Strings.NOTIFICATION_PERMISSION,
      Strings.NOTIFICATION_OPEN_SETTINGS,
      [
        {
          text: Strings.OPEN_SETTINGS,
          style: 'cancel',
          onPress: () => {
            openSettings();
            dispatch(updateNotificationAvailable(true));
          },
        },

        {
          text: Strings.OK,
          onPress: () => {
            dispatch(updateNotificationAvailable(true));
          },
        },
      ],
      { cancelable: false }
    );
  };

  const requestNotificationPermission = async () => {
    request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS)
      .then((result) => {
        switch (result) {
          case RESULTS.UNAVAILABLE:
            dispatch(updateNotificationAvailable(true));
            break;
          case RESULTS.DENIED:
            dispatch(updateNotificationAvailable(true));
            break;
          case RESULTS.LIMITED:
            dispatch(updateNotificationAvailable(true));
            break;
          case RESULTS.GRANTED:
            dispatch(updateNotificationAvailable(true));
            break;
          case RESULTS.BLOCKED:
            showAlert();
            break;
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const onPress = () => {
    requestNotificationPermission();
  };

  const mayBeLater = () => {
    dispatch(updateNotificationAvailable(true));
  };

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.pH40,
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcSpaceBetn,
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mT20,
          globalStyles.mB20,
          globalStyles.flexColAlCenterJcCenter,
        ]}
      >
        <View />
        <SVGS.NotificationBell height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              globalStyles.poppinSemiBold24,
              globalStyles.flexShrink1,
              globalStyles.flexWrap,
              globalStyles.pT50,
              globalStyles.textAlignCenter,
              {
                color: colors['lightTheme'].textPrimary,
              },
            ]}
          >
            {Strings.ENABLE_NOTIFICATION}
          </Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={[
              globalStyles.poppinRegular14,
              globalStyles.flexShrink1,
              globalStyles.flexWrap,
              globalStyles.textAlignCenter,
              globalStyles.pT10,
              {
                color: colors['lightTheme'].davysGrey,
              },
            ]}
          >
            {Strings.NOTIFICATION_INFO}
          </Text>
        </View>
      </View>
      <View
        style={[
          globalStyles.alignSelfStretch,
          globalStyles.alignItemsCenter,
          { marginBottom: 30 },
        ]}
      >
        <GradientButton
          textStyle={[
            globalStyles.poppinSemiBold16,
            { color: colors['lightTheme'].textTertiary },
          ]}
          onPress={onPress}
          text={Strings.ENABLE}
        />
        <TouchableOpacity onPress={mayBeLater}>
          <Text
            style={[
              globalStyles.p30,
              {
                color: colors['lightTheme'].persianBlue,
              },
              globalStyles.poppinMedium16,
            ]}
          >
            {Strings.MAY_BE_LATER}
          </Text>
        </TouchableOpacity>
        <PoweredBy />
      </View>
    </View>
  );
};
