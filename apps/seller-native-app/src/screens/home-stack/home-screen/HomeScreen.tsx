import { CustomerStackNavProps, HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import {
  CustomerInvoiceList,
  LedgerList,
  OutstandingInvoiceAmountCard,
  UserAccountDetails,
} from '@zonofi/seller-customer-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  SceneMap,
  TabBar,
  TabBarIndicator,
  TabBarItem,
  TabView,
} from 'react-native-tab-view';
import {
  CustomerPaymentList,
  RecordPaymentBottomModalSheet,
} from '@zonofi/seller-payment-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { PrincipalScreen } from '../principal-screen/PrincipalScreen';
import { ZonoMoneyScreen } from '../zono-money-screen/ZonoMoneyScreen';
import Animated from 'react-native-reanimated';
import { usePubNubService } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspaceId, useLazyGetEventsQuery , channelsOperations, dispatch, store } from '@zonofi/seller-rtk-store';
import moment from 'moment';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
  route,
}) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'PrincipalScreen', title: 'Principal' },
    { key: 'DashboardScreen', title: 'Dashboard' },
  ]);
  const { addListenersAndSubscribers, removeListenersAndSubscribers } =
    usePubNubService();
  const [fetchEvents, eventsResponse] = useLazyGetEventsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  
  React.useEffect(() => {
    addListenersAndSubscribers();
    fetchEvents({
      workspaceId: workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: 1,
      },
    });

    const getChannels = async() => {
      dispatch(channelsOperations.getChannelMembers({
        id: '023151bc-b459-4478-9d8e-c41d5cdc2e58'
      }))
    }

    getChannels();
    console.log(store?.getState().channels, 'homeChannelsData')

    
  }, []);

  const Principal = () => (
    <PrincipalScreen navigation={navigation} route={route} />
  );

  const Dashboard = () => (
    <ZonoMoneyScreen navigation={navigation} route={route} />
  );

  const renderScene = SceneMap({
    PrincipalScreen: Principal,
    DashboardScreen: Dashboard,
  });
  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      renderTabBar={({ jumpTo, layout, navigationState, position }) => (
        <TabBar
          jumpTo={jumpTo}
          layout={layout}
          navigationState={navigationState}
          position={position}
          indicatorStyle={styles.indicatorStyle}
          renderIndicator={(props) => {
            const width = props.getTabWidth(navigationState.index) - 10;
            return <TabBarIndicator {...props} width={width} />;
          }}
          renderTabBarItem={(props) => (
            <TabBarItem
              {...props}
              renderLabel={({ focused, route }) => (
                <Text
                  style={[
                    styles.label,
                    {
                      fontWeight: focused
                        ? fontConfig.default.semiBold.fontWeight
                        : fontConfig.default.regular.fontWeight,
                      color: focused
                        ? colors.mediumAquamarine.color
                        : colors.white.color,
                    },
                  ]}
                  key={route.title}
                >
                  {route.title}
                </Text>
              )}
            />
          )}
          scrollEnabled={true}
          style={styles.tabBarStyle}
          gap={30}
          tabStyle={styles.tabStyle}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  indicatorStyle: {
    backgroundColor: colors.mediumAquamarine.color,
    height: 3,
    left: 15,
    borderRadius: 6,
  },
  tabStyle: {
    width: 'auto',
  },
  tabBarStyle: {
    backgroundColor: colors.richBlack.color,
    paddingLeft: 10,
  },
  label: {
    fontFamily: fontConfig.default.semiBold.fontFamily,
    fontSize: 16,
  },
  tabBarView: { flex: 1, backgroundColor: 'transparent' },
});
