import { HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';

import {
  SceneMap,
  TabBar,
  TabBarIndicator,
  TabBarItem,
  TabView,
} from 'react-native-tab-view';

import { PrincipalScreen } from '../principal-screen/PrincipalScreen';
import { ZonoMoneyScreen } from '../zono-money-screen/ZonoMoneyScreen';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import {
  getAllChannelIds,
  getWorkspaceId,
  useLazyGetEventsQuery,
  getAllMessages,
} from '@zonofi/seller-rtk-store';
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
  const { addListenersAndSubscribers, getHistoryMessages } = usePubNubService();
  const [fetchEvents] = useLazyGetEventsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const getAllChannels = useAppSelector(getAllChannelIds);
  const allMesages = useAppSelector(getAllMessages);

  React.useEffect(() => {
    console.log(allMesages, 'getAllChannelsgetAllChannels');
  }, [allMesages]);

  React.useEffect(() => {
    addListenersAndSubscribers();
    fetchEvents({
      workspaceId: workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: 1,
      },
    });
    getHistoryMessages(
      null,
      '{"channels":["28b9633f-a2e3-425a-a020-68c93d7f40d8"],"count":20}'
    );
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
