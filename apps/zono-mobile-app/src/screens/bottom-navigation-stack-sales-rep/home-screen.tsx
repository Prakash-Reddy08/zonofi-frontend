import { ScrollView, StatusBar, View } from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  FeedsModal,
  MetricsCard,
  SalesLeaderBoard,
  TeamInviteWelcomeModal,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import {
  EntityType,
  dispatch,
  getUserData,
  getWorkspace,
  store,
  updateUser,
} from '@zonofi/seller-rtk-store';
import React, { useEffect } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = ({ navigation, route }) => {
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

  const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
  const snapPoints = React.useMemo(() => ['60%'], []);

  useEffect(() => {
    if (userData?.newUser) {
      teamInviteWecomeRef.current?.present();
    }
  }, [userData]);

  const onOkayPress = () => {
    dispatch(
      updateUser({
        ...userData,
        newUser: false,
      })
    );
    teamInviteWecomeRef.current?.close();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets
            ? route?.params?.bottomInsets + 10
            : 80,
        },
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          globalStyles.flex1,
          globalStyles.m16,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        ]}
        contentContainerStyle={[globalStyles.gap16]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="always"
      >
        <MetricsCard />
        <SalesLeaderBoard />
        <AllCustomersChartCard />
        <CustomersByOrderValueCard key="top" chartType={'top'} />
        <CustomersByOrderValueCard key="bottom" chartType={'bottom'} />
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
      <TeamInviteWelcomeModal
        ref={teamInviteWecomeRef}
        userName={userName}
        snapPoints={snapPoints}
        workspaceName={getFormattedName(workspace?.spaceName || '')}
        onOkayPress={onOkayPress}
      />
    </View>
  );
};
