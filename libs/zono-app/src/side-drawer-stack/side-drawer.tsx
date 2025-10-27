import React from 'react';
import {
  LayoutChangeEvent,
  Platform,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { Text, Avatar } from '../common';
import {
  dispatch,
  getUserData,
  getUserId,
  getWorkspace,
  logOut,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useLogoutMutation,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { getFormattedName } from '../helpers';
import { ActivityIndicator, Divider } from 'react-native-paper';
import { useGetHeaderText } from '../hooks';
import { AppName, DevicePlatform, titleTruncate } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { InviteUserType } from '../types';
import DeviceInfo from 'react-native-device-info';
import { Strings } from '../locales';
import { upperCase } from 'lodash';
import { i18nService } from '@zonofi/i18n';

interface SideDrawerProps extends DrawerContentComponentProps {
  onLanguageSelectionPress: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  onLanguageSelectionPress,
  ...props
}) => {
  const {
    workspaceRoles = [],
    firstName = '',
    email,
    mobile,
  } = useAppSelector(getUserData);
  const workspace = getWorkspace(store.getState());
  const userId = useAppSelector(getUserId);
  const loggedInUserType = useGetLoggedInUserType();
  const { subHeaderText } = useGetHeaderText();
  const [logoutApi] = useLogoutMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();

  const [height, setHeight] = React.useState(50);
  const [isLoggingOut, setIsLoggingOut] = React.useState(false);

  const onLayoutChange = (event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height);
  };

  const profilePicTag = React.useMemo(() => {
    let tag = workspaceRoles?.[0];

    if (
      workspaceRoles?.length > 1 &&
      loggedInUserType === InviteUserType.CFA_LOWER
    ) {
      if (workspaceRoles[0] === Strings.ADM) {
        tag = `${Strings.ADMIN}/${workspaceRoles[1]}`;
      } else {
        tag = workspaceRoles[1];
      }
    } else if (
      workspaceRoles?.length > 0 &&
      workspaceRoles[0] === Strings.ADM
    ) {
      tag = Strings.ADMIN;
    }

    return tag;
  }, [workspaceRoles, loggedInUserType]);

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
      await updateFCMToken({
        appName: AppName.SELLER,
        devicePlatform: upperCase(Platform.OS) as DevicePlatform,
        token: '',
        userId: userId,
        deviceId: '',
        sellerWorkspaceId: workspace?.id,
      }).unwrap();
    } finally {
      setTimeout(() => {
        dispatch(logOut());
        props.navigation.navigate(ZONOAPPROUTES.AUTH_STACK, {
          screen: ZONOAPPROUTES.LOGIN_SCREEN,
        });
        setIsLoggingOut(false);
      }, 100);
      i18nService.reset();
    }
  };

  const topItem = [
    {
      name: Strings.FIRM_DETAILS,
      icon: <SVGS.FirmBlack />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.FIRM_DETAILS_SCREEN,
        });
      },
    },
    {
      name: Strings.NOTIFICATION_SETTINGS,
      icon: <SVGS.BellGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.NOTIFICATION_SETTING_SCREEN,
        });
      },
    },
    {
      name: Strings.HELP,
      icon: <SVGS.HelpGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.HELP_SCREEN,
        });
      },
    },
    {
      name: Strings.ABOUT,
      icon: <SVGS.HelpGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.ABOUT_SCREEN,
        });
      },
    },
  ];
  const bottomItem = [
    {
      name: Strings.LOGOUT,
      icon: <SVGS.LogoutRed />,
      onPress: () => {
        setIsLoggingOut(true);
        handleLogout();
      },
      color: colors['lightTheme'].danger,
    },
  ];

  return (
    <DrawerContentScrollView
      scrollEnabled={false}
      {...props}
      style={[globalStyles.flexColumn, globalStyles.pV16]}
    >
      <BackButton />
      <View style={[globalStyles.gap8]} onLayout={onLayoutChange}>
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <Avatar
            title={firstName}
            profileUrl={workspace?.profilePic}
            size={56}
          />
          {/* <TouchableOpacity
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.gap4,
              globalStyles.pH20,
            ]}
            onPress={onLanguageSelectionPress}
          >
            <SVGS.Language />
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.LANGUAGE}
            </Text>
          </TouchableOpacity> */}
        </View>
        <View style={[globalStyles.gap6, globalStyles.mL16]}>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.gap6]}
          >
            <View style={[globalStyles.gap6, globalStyles.flexRow]}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  globalStyles.pV2,
                  globalStyles.lineHeight20,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                    maxWidth: ACTUAL_WIDTH * 0.6,
                  },
                ]}
                selectable
              >
                {titleTruncate(getFormattedName(firstName), 20)}
              </Text>
              {profilePicTag && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    globalStyles.lineHeight14,
                    globalStyles.textAlignCenter,
                    globalStyles.borderRd4,
                    globalStyles.pV2,
                    globalStyles.pH6,
                    globalStyles.mT2,
                    globalStyles.alignSelfFlexStart,
                    {
                      color: colors['lightTheme'].limeGreen,
                      backgroundColor: colors['lightTheme'].roseQuartz,
                    },
                  ]}
                >
                  {profilePicTag}
                </Text>
              )}
            </View>
            <TouchableOpacity
              onPress={() => {
                props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
                  screen: ZONOAPPROUTES.PERSONAL_DETAILS_SCREEN,
                });
              }}
              style={[globalStyles.mR14]}
            >
              <SVGS.Pencil />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.lineHeight14,
              {
                color: colors['lightTheme'].darkGrey,
              },
            ]}
            selectable
          >
            {`${email ? `${email} ${Strings.DOT_SEPERATOR_M} +` : ''}${mobile ? `${mobile}` : ''}`}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.lineHeight14,
              {
                color: colors['lightTheme'].darkGrey,
              },
            ]}
            selectable
          >
            {subHeaderText}
          </Text>
        </View>
      </View>
      <Divider
        style={{
          backgroundColor: colors['lightTheme'].chineseWhite,
          height: 1,
          marginTop: 16,
        }}
      />
      <ScrollView
        style={[
          [
            globalStyles.flex1,
            {
              height: ACTUAL_HEIGHT - (height + 120),
              borderBottomRightRadius: 16,
            },
          ],
        ]}
        contentContainerStyle={[
          globalStyles.flex1,
          globalStyles.flexColJcSpaceBetn,
        ]}
        scrollEnabled={true}
      >
        <View>
          {topItem.map((item, index) => (
            <DrawerItem
              key={index}
              label={() => (
                <Text
                  style={[
                    globalStyles.ttHovesMedium18,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {item.name}
                </Text>
              )}
              icon={() => item.icon}
              onPress={item.onPress}
            />
          ))}
        </View>
        <View>
          {bottomItem.map((item, index) => (
            <DrawerItem
              key={index}
              label={() => (
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium18,
                      {
                        color: item?.color || colors['lightTheme'].darkGrey,
                        opacity: isLoggingOut ? 0.5 : 1,
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                  {isLoggingOut && (
                    <ActivityIndicator
                      size="small"
                      color={item?.color || colors['lightTheme'].darkGrey}
                      style={[
                        globalStyles.posAbsolute,
                        globalStyles.posTop0,
                        globalStyles.posBottom0,
                        globalStyles.posRight0,
                        globalStyles.posLeft0,
                      ]}
                    />
                  )}
                </View>
              )}
              icon={() => item.icon}
              onPress={item.onPress}
              pressColor={colors['lightTheme'].white}
            />
          ))}

          <DrawerItem
            pressColor={colors['lightTheme'].white}
            label={() => (
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.lineHeight16,
                  globalStyles.mB18,
                  globalStyles.letterSpaceMinusZeroPointOneFour,
                  { color: colors['lightTheme'].midGrey },
                ]}
              >
                {`${Strings.POWERED_BY_ZOTOK.replace(
                  'X',
                  `${DeviceInfo.getVersion()}-${DeviceInfo.getBuildNumber()}`
                )}`}
              </Text>
            )}
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </DrawerContentScrollView>
  );
};

const BackButton = () => {
  return (
    <View
      style={[
        globalStyles.posAbsolute,
        globalStyles.alignItemsCenter,
        globalStyles.justifyContentCenter,
        {
          right: -60,
          top: ACTUAL_HEIGHT / 2.3,
          width: 80,
          height: 80,
          borderRadius: 100,
          backgroundColor: colors['lightTheme'].teal,
        },
      ]}
    >
      <Icon
        name={'chevron-left'}
        type={'entypo'}
        color={colors['lightTheme'].white}
        size={18}
        style={{ right: 30 }}
      />
    </View>
  );
};
