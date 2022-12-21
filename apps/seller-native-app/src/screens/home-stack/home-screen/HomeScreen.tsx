import { HomeStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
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
  getWorkspaceId,
  useLazyGetEventsQuery,
  getLinkedWorkspaces,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { LoadingSpinner } from '@zonofi/shared';

export const HomeScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
  route,
}) => {
  const [index, setIndex] = React.useState(0);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const [routes, setRoutes] = React.useState([
    { key: 'PrincipalScreen', title: 'Principal' },
    { key: 'DashboardScreen', title: 'Dashboard' },
  ]);

  const { addListenersAndSubscribers, updateUnreadMessageCounts } =
    usePubNubService();
  const [fetchEvents] = useLazyGetEventsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    setRoutes(
      !_.isEmpty(linkedWorkspaces)
        ? [
            { key: 'PrincipalScreen', title: 'Principal' },
            { key: 'DashboardScreen', title: 'Dashboard' },
          ]
        : [{ key: 'DashboardScreen', title: 'Dashboard' }]
    );
  }, [linkedWorkspaces]);

  React.useEffect(() => {
    addListenersAndSubscribers();
    updateUnreadMessageCounts();
    fetchEvents({
      workspaceId: workspaceId,
      params: {
        startDate: moment().format('MM-DD-YYYY'),
        pageNo: 1,
      },
    });
  }, [workspaceId]);

  const renderScene = ({ route }) => {
    if (route?.key === 'PrincipalScreen') {
      return <PrincipalScreen navigation={navigation} route={route} />;
    } else if (route?.key === 'DashboardScreen') {
      return <ZonoMoneyScreen navigation={navigation} route={route} />;
    } else
      return (
        <GradientView>
          <LoadingSpinner size={'large'} />
        </GradientView>
      );
  };

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      onIndexChange={setIndex}
      style={{ backgroundColor: colors.richBlack.color }}
      // lazy
      renderTabBar={({ jumpTo, layout, navigationState, position }) => (
        <TabBar
          jumpTo={jumpTo}
          layout={layout}
          navigationState={navigationState}
          position={position}
          indicatorStyle={styles.indicatorStyle}
          bounces={false}
          renderIndicator={(props) => {
            const width = props.getTabWidth(navigationState.index) - 10;
            const widthSingle = props.getTabWidth(navigationState.index) - 50;
            return (
              <TabBarIndicator
                {...props}
                width={!_.isEmpty(linkedWorkspaces) ? width : widthSingle}
              />
            );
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
          tabStyle={
            !_.isEmpty(linkedWorkspaces) ? { width: 'auto' } : styles.tabStyle
          }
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
    // width: wp(26),
    maxWidth: wp(30),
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
