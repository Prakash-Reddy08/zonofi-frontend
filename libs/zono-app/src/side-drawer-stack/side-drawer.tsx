import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { LayoutChangeEvent, View } from 'react-native';
import { Text, Avatar } from '../common';
import {
  dispatch,
  getUserData,
  getWorkspace,
  logOut,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetDocumentsQuery,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { getFormattedName } from '../helpers';
import { ScrollView } from 'react-native-gesture-handler';
import React, { useMemo } from 'react';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native';
import { useGetHeaderText } from '../hooks';
import { titleTruncate } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { InviteUserType, LanguageCode } from '../types';
import DeviceInfo from 'react-native-device-info';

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
  const [fetchProfilePic, profilePicRes] = useLazyGetDocumentsQuery();
  const [height, setHeight] = React.useState(50);
  const loggedInUserType = useGetLoggedInUserType();
  const { subHeaderText } = useGetHeaderText();
  const [logout] = useLogoutMutation();
  const currentLanguage = useMemo(() => {
    const code = Strings.getLanguage();
    const lang = Object.entries(LanguageCode).find(
      ([_, value]) => value === code
    );
    return lang?.[0];
  }, []);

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

  const onLogout = () => {
    logout();
    dispatch(logOut());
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
      onPress: onLogout,
      color: colors['lightTheme'].danger,
    },
  ];

  React.useEffect(() => {
    fetchProfilePic({
      workspaceId: workspace.id,
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: workspace.id,
      documentType: 'customer',
    });
  }, []);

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
            profileUrl={profilePicRes?.data?.[0]?.url}
            size={56}
          />
          <TouchableOpacity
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
              {currentLanguage}
            </Text>
          </TouchableOpacity>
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
            {`${email || ''} ${mobile ? `· +91 ${mobile?.slice(3)}` : ''}`}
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
              label={({ focused }) => (
                <Text
                  style={[
                    globalStyles.ttHovesMedium18,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {item.name}
                </Text>
              )}
              icon={({ focused }) => item.icon}
              onPress={item.onPress}
            />
          ))}
        </View>
        <View>
          {bottomItem.map((item, index) => (
            <DrawerItem
              key={index}
              label={({ focused }) => (
                <Text
                  style={[
                    globalStyles.ttHovesMedium18,
                    { color: item?.color || colors['lightTheme'].darkGrey },
                  ]}
                >
                  {item.name}
                </Text>
              )}
              icon={({ focused }) => item.icon}
              onPress={item.onPress}
            />
          ))}
          <DrawerItem
            pressColor={colors['lightTheme'].white}
            label={({ focused }) => (
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.lineHeight16,
                  globalStyles.mB18,
                  { color: colors['lightTheme'].midGrey, letterSpacing: -0.14 },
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
        style={[
          {
            right: 30,
          },
        ]}
      />
    </View>
  );
};
