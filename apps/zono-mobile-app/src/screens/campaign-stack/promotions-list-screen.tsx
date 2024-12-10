import React from 'react';
import {
  BottomNavigationStackNavProps,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { View } from 'react-native';
import { DrawerActions } from '@react-navigation/native';

export const PromotionsListScreen: React.FC<
  BottomNavigationStackNavProps<'PromotionsListScreen'>
> = ({ navigation, route }) => {
  const { subHeaderText } = useGetHeaderText();

  return (
    <>
      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].homeScreen.backgroundColor,
            marginBottom: route?.params?.bottomInsets,
          },
        ]}
      >
        <TopHeader
          onOpenMenuDrawer={() => {
            navigation?.dispatch(DrawerActions?.toggleDrawer());
          }}
          headerText={Strings.PROMOTIONS}
          subHeaderText={subHeaderText}
          onSearchClick={() => {}}
          onFilterClick={() => {}}
          onCalendarClick={() => {}}
        />
      </View>
    </>
  );
};
