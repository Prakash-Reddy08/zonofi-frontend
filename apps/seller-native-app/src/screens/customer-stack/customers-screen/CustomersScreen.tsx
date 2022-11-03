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

import { AllCustomersScreen } from '../all-customers-screen/AllCustomersScreen';
import { OutstandingScreen } from '../outstanding-screen/OutstandingScreen';
import { OverdueScreen } from '../overdue-screen/OverdueScreen';

export const CustomersScreen: React.FC<HomeStackNavProps<'HomeScreen'>> = ({
  navigation,
  route,
}) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'OutstandingScreen', title: 'Outstanding' },
    { key: 'OverdueScreen', title: 'OverDue' },
    { key: 'AllCustomersScreen', title: 'All' },
  ]);

  const Outstanding = () => (
    <OutstandingScreen navigation={navigation} route={route}/>
  );
  const OverDue = () => (
    <OverdueScreen navigation={navigation} route={route} />
  );

  const All = () => (
    <AllCustomersScreen navigation={navigation} route={route} />
  );

  const renderScene = SceneMap({
    OutstandingScreen: Outstanding,
    OverdueScreen: OverDue,
    AllCustomersScreen: All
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
