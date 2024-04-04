import { SafeAreaView, StatusBar, View } from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  MetricsCard,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import { getUserData, getWorkspace, store } from '@zonofi/seller-rtk-store';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = ({ navigation }) => {
  const userData = getUserData(store.getState());
  const userName = getFormattedName(userData?.firstName || '');
  const workspace = getWorkspace(store.getState());
  const firmNameWithLabel = `Sales Rep · ${getFormattedName(
    workspace?.spaceName || ''
  )}`;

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
    </View>
  );
};
