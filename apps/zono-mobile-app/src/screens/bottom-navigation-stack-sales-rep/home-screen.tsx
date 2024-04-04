import { SafeAreaView, StatusBar, View } from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  FeedsModal,
  MetricsCard,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import {
  EntityType,
  getUserData,
  getWorkspace,
  store,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = ({ navigation }) => {
  const userData = getUserData(store.getState());
  const userName = getFormattedName(userData?.firstName || '');
  const workspace = getWorkspace(store.getState());
  const firmNameWithLabel = `Sales Rep · ${getFormattedName(
    workspace?.spaceName || ''
  )}`;
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={userName}
        subHeaderText={firmNameWithLabel}
        onNavigateToFeeds={() => {
          handlePresentModalPress();
        }}
      />
      <SafeAreaView
        style={[
          globalStyles.flex1,
          globalStyles.m16,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].grey97Opacity },
        ]}
      >
        <MetricsCard />
      </SafeAreaView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </View>
  );
};
