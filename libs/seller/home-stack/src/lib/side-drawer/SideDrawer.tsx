import React from 'react';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { colors, fontConfig } from '@zonofi/seller-design-system';

import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import { getWorkspaces } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { Avatar, GradientView } from '@zonofi/shared';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface SideDrawerProps {}

export const SideDrawer: React.FC<DrawerContentComponentProps> = (props) => {
  const dispatch = useDispatch();
  const workspaces = useAppSelector(getWorkspaces);

  React.useEffect(() => {
    console.log(
      workspaces.map((val) => val.spaceName),
      'WROKSPACES'
    );
  }, [workspaces]);

  return (
    <GradientView>
      <DrawerContentScrollView {...props}>
        {workspaces.map((workspace) => (
          <TouchableOpacity style={styles.container}>
            <Avatar
              title={workspace?.spaceName ? workspace?.spaceName : ''}
              profileUrl={workspace.profilePic}
            />
            <Text style={styles.text}>
              {_.startCase(_.camelCase(workspace.spaceName))}
            </Text>
          </TouchableOpacity>
        ))}
      </DrawerContentScrollView>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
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
