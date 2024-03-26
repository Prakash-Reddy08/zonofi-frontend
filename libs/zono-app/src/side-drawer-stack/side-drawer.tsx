import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import {
  LayoutChangeEvent,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Avatar } from '../common';
import {
  dispatch,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../constants';
import { camelCase, startCase } from 'lodash';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { getFormattedName } from '../helpers';
import { Divider } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import React from 'react';

export const MainSideDrawer: React.FC<DrawerContentComponentProps> = (
  props
) => {
  const user = useAppSelector(getUserData);
  const workspaceName = useAppSelector(getWorkspace)?.spaceName;
  const [height, setHeight] = React.useState(50);
  const onLayoutChange = (event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height);
  };

  const topItem = [
    {
      name: Strings.FIRM_DETAILS,
      icon: <SVGS.FirmBlack />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.FIRM_DETAILS_SCREEN,
        });
        props.navigation.closeDrawer();
      },
    },
    {
      name: Strings.MY_TEAM,
      icon: <SVGS.TeamDarkBlue />,
      onPress: () => {},
    },
  ];
  const bottomItem = [
    {
      name: Strings.CONFIG_SETTINGS,
      icon: <SVGS.SettingsGrey />,
      onPress: () => {},
    },
    {
      name: Strings.NOTIFICATION_SETTINGS,
      icon: <SVGS.BellGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.NOTIFICATION_SETTING_SCREEN,
        });
        props.navigation.closeDrawer();
      },
    },
    {
      name: Strings.HELP,
      icon: <SVGS.HelpGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.HELP_SCREEN,
        });
        props.navigation.closeDrawer();
      },
    },
    {
      name: Strings.ABOUT,
      icon: <SVGS.HelpGrey />,
      onPress: () => {
        props.navigation.navigate(ZONOAPPROUTES.ACCOUNT_STACK, {
          screen: ZONOAPPROUTES.ABOUT_SCREEN,
        });
        props.navigation.closeDrawer();
      },
    },
    {
      name: Strings.LOGOUT,
      icon: <SVGS.LogoutRed />,
      onPress: () => {
        dispatch(logOut());
      },
      color: '#DE350B',
    },
  ];
  return (
    <DrawerContentScrollView
      scrollEnabled={false}
      {...props}
      style={[globalStyles.flexColumn, globalStyles.pV16]}
    >
      <View style={[globalStyles.gap8]} onLayout={onLayoutChange}>
        <Avatar
          title={user?.firstName || ''}
          profileUrl={user.profilePic}
          size={56}
        />
        <View style={[globalStyles.gap6, globalStyles.mL16]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              globalStyles.lineHeight24,
              { color: '#091E42' },
            ]}
          >
            {getFormattedName(user?.firstName)}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.lineHeight14,
              {
                color: '#626F86',
              },
            ]}
          >
            {`${user?.email || ''} ${
              user?.mobile ? `· +91 ${user?.mobile?.slice(2)}` : ''
            }`}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.lineHeight14,
              {
                color: '#626F86',
              },
            ]}
          >
            {getFormattedName(workspaceName)}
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
              height: ACTUAL_HEIGHT - (height + 82),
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
                    globalStyles.ttHoversMedium18,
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
                    globalStyles.ttHoversMedium18,
                    { color: item?.color || '#626F86' },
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
            label={({ focused }) => (
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.lineHeight16,
                  globalStyles.mB18,
                  { color: '#B3B9C4', letterSpacing: -0.14 },
                ]}
              >
                {Strings.POWERED_BY_ZOTOK}
              </Text>
            )}
            onPress={() => {}}
          />
        </View>
      </ScrollView>
    </DrawerContentScrollView>
  );
};
