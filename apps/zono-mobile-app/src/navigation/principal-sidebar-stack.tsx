import { PrincipalSideBarStackParamList } from './stack-param-list';
import React from 'react';
import { HomeScreen } from '../screens';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  SVGS,
  SideDrawer,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { TouchableOpacity, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Drawer = createDrawerNavigator<PrincipalSideBarStackParamList>();
type DrawerProps = {};
const workspace = {
  img: 'https://picsum.photos/200',
  header: 'Sun Pharma',
  sub: 'C0ZNNKH0DO',
};
export const PrincipalSideBarStack: React.FC<DrawerProps> = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <SideDrawer props={props} />}>
      <Drawer.Screen
        name={ZONOAPPROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <SafeAreaView
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pH16,
                  { backgroundColor: colors['lightTheme'].midnightBlue },
                ]}
              >
                <TouchableOpacity
                  style={[globalStyles.flexRowAlCenter, globalStyles.mV12]}
                  onPress={() => {
                    navigation.openDrawer();
                  }}
                >
                  <Avatar.Image
                    source={{
                      uri: workspace.img,
                    }}
                    size={40}
                    style={[globalStyles.mR12]}
                  />
                  <View style={[globalStyles.flexColumn]}>
                    <Text
                      style={[
                        globalStyles.poppinMedium16,
                        { color: colors['lightTheme'].textTertiary },
                      ]}
                    >
                      {workspace.header}
                    </Text>
                    <Text
                      style={[
                        globalStyles.poppinMedium12,
                        { color: colors['lightTheme'].grey },
                      ]}
                    >
                      {workspace.sub}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    globalStyles.p8,
                    globalStyles.borderRd20,
                    { backgroundColor: colors['lightTheme'].secondary },
                  ]}
                >
                  <SVGS.Bell />
                </TouchableOpacity>
              </SafeAreaView>
            );
          },
        }}
      />
    </Drawer.Navigator>
  );
};
