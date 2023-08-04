import { PrincipalSideBarStackParamList } from './stack-param-list';
import React from 'react';
import { HomeScreen } from '../screens';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import { BottomNavigationStack } from './bottom-navigation-stack';

const Drawer = createDrawerNavigator<PrincipalSideBarStackParamList>();
type DrawerProps = {};

export const PrincipalSideBarStack: React.FC<DrawerProps> = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name={ZONOAPPROUTES.HOME_SCREEN} component={HomeScreen} />
    </Drawer.Navigator>
  );
};
