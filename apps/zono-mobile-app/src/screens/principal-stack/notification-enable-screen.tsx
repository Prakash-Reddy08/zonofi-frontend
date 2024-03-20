import React from 'react';
import { PrincipalStackNavProps } from '../../navigation';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AppName,
  GradientButton,
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { RESULTS, requestNotifications } from 'react-native-permissions';
import UltimateConfig from 'react-native-ultimate-config';

const IMAGE_HEIGHT = ACTUAL_HEIGHT * 0.2;
const IMAGE_WIDTH = ACTUAL_WIDTH * 0.5;

export const NotificationEnableScreen: React.FC<
  PrincipalStackNavProps<'NotificationEnableScreen'>
> = ({ navigation }) => {
  const openSettings = () => {
    Linking.openSettings();
  };
  const isPharmConnect = UltimateConfig.APP === AppName.PHARMCONNECT;
  /*
   * Env:
   *      1. Pharmconnect: navigate to principal selection screen,
   *      2. Zono Digital: navigate to zono distributor home screen
   */
  const navigate = () => {
    if (isPharmConnect) {
      navigation.navigate(ZONOAPPROUTES.PRINCIPAL_SIDEBAR_STACK, {
        screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
      });
    } else {
      navigation.navigate(
        ZONOAPPROUTES.ZONO_DISTRIBUTOR_BOTTOM_NAVIGATION_STACK,
        {
          screen: ZONOAPPROUTES.ZONO_DISTRIBUTOR_HOME_SCREEN,
        }
      );
    }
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
          },
        },

        {
          text: Strings.OK,
          onPress: () => {
            navigate();
          },
        },
      ],
      { cancelable: false }
    );
  };

  const requestNotificationPermission = async () => {
    requestNotifications(['alert', 'sound']).then(({ status, settings }) => {
      switch (status) {
        case RESULTS.BLOCKED:
          showAlert();
          break;
        default:
          navigate();
          break;
      }
    });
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
        <View style={[globalStyles.flexRow]}>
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
        <View style={[globalStyles.flexRow]}>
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
            {
              Strings[
                `NOTIFICATION_INFO_${
                  UltimateConfig.APP === AppName.ZONO_DIGITAL ? 'ZONO' : ''
                }`
              ]
            }
          </Text>
        </View>
      </View>
      <View
        style={[
          globalStyles.alignSelfStretch,
          globalStyles.alignItemsCenter,
          globalStyles.mB30,
        ]}
      >
        <GradientButton
          textStyle={[
            globalStyles.poppinSemiBold16,
            { color: colors['lightTheme'].textTertiary },
          ]}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          onPress={requestNotificationPermission}
          text={Strings.ENABLE}
        />
        <TouchableOpacity onPress={navigate}>
          <Text
            style={[
              globalStyles.p30,
              {
                color: colors['lightTheme'].primary,
              },
              globalStyles.poppinMedium16,
            ]}
          >
            {Strings.MAY_BE_LATER}
          </Text>
        </TouchableOpacity>
        <PoweredBy
          textStyle={[
            UltimateConfig.APP === AppName.PHARMCONNECT
              ? globalStyles.poppinRegular12
              : globalStyles.poppinRegular10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        />
      </View>
    </View>
  );
};
