import { PrincipalSideBarStackParamList } from './stack-param-list';
import React from 'react';
import { HomeScreen } from '../screens';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator<PrincipalSideBarStackParamList>();
type DrawerProps = {};

export const PrincipalSideBarStack: React.FC<DrawerProps> = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="HomeScreen" component={HomeScreen} />
    </Drawer.Navigator>
  );
};
