import React from 'react';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
} from '@react-navigation/drawer';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { colors, fontConfig } from '@zonofi/seller-design-system';

import {
  getUserData,
  getWorkspace,
  getWorkspaces,
  selectWorkspace,
  Workspace,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { Avatar, GradientView, Strings } from '@zonofi/shared';
import _ from 'lodash';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface SideDrawerProps {}

export const SideDrawer: React.FC<DrawerContentComponentProps> = (props) => {
  const dispatch = useDispatch();
  const workspaces = useAppSelector(getWorkspaces);
  const selectedWorkspace = useAppSelector(getWorkspace);
  const userData = useAppSelector(getUserData);
  const onChangeWorkspacePress = (workspace: Workspace) => {
    if (selectedWorkspace.id !== workspace.id) {
      dispatch(selectWorkspace(workspace));
      props.navigation.closeDrawer();
    }
  };

  return (
    <GradientView>
      <DrawerContentScrollView {...props}>
        {workspaces.map((workspace) => (
          <TouchableOpacity
            style={styles.container}
            onPress={() => {
              onChangeWorkspacePress(workspace);
            }}
          >
            <Avatar
              title={workspace?.spaceName ? workspace?.spaceName : ''}
              profileUrl={workspace.profilePic}
            />
            <Text style={styles.text}>
              {_.startCase(_.camelCase(workspace.spaceName))}
            </Text>
          </TouchableOpacity>
        ))}
        <DrawerItem
          label={Strings.TEAMS}
          onPress={() =>
            props.navigation.navigate(
              SELLER_NATIVE_APP_ROUTES.TEAM_MEMBER_STACK,
              { screen: SELLER_NATIVE_APP_ROUTES.TEAM_SCREEN }
            )
          }
          inactiveTintColor="white"
        />
        {userData?.role === 'support' && (
          <DrawerItem
            label={Strings.LOGIN_ONBEHALF}
            onPress={() =>
              props.navigation.navigate(
                SELLER_NATIVE_APP_ROUTES.SETTINGSSTACK,
                {
                  screen: SELLER_NATIVE_APP_ROUTES.LOGIN_ONBEHALF_SCREEN,
                }
              )
            }
            inactiveTintColor="white"
          />
        )}
      </DrawerContentScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  drawerLabelStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.white.color,
    fontSize: 16,
  },
  headerText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#A6A4A4',
    fontSize: 13,
  },
  svg: { alignSelf: 'center' },
  logOutText: { color: colors.white.color },
  amount: { fontSize: 30 },
  container: { flexDirection: 'row', marginVertical: 10 },
  flex: { flex: 1 },
  text: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    paddingLeft: 10,
  },
});
