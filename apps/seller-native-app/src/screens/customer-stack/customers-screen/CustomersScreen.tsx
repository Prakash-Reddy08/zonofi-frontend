import { BottomNavigationStackNavProps } from '../../../navigation';
import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import {
  colors,
  FabGroup,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';

import {
  TabBar,
  TabBarIndicator,
  TabBarItem,
  TabView,
} from 'react-native-tab-view';

import { AllCustomersScreen } from '../all-customers-screen/AllCustomersScreen';
import { OutstandingScreen } from '../outstanding-screen/OutstandingScreen';
import { OverdueScreen } from '../overdue-screen/OverdueScreen';
import { LoadingSpinner } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  dispatch,
  getCustomerBottomSheetModalState,
  toggleCustomerBottomSheetModal,
} from '@zonofi/seller-rtk-store';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';

export const CustomersScreen: React.FC<
  BottomNavigationStackNavProps<'CustomersScreen'>
> = ({ navigation, route }) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'OutstandingScreen', title: 'Outstanding' },
    { key: 'OverdueScreen', title: 'OverDue' },
    { key: 'AllCustomersScreen', title: 'All' },
  ]);
  const bottomSheetModalState = useAppSelector(
    getCustomerBottomSheetModalState
  );
  useEffect(() => {
    dispatch(toggleCustomerBottomSheetModal(false));
  }, []);
  const renderScene = ({ route }) => {
    if (route.key === 'OutstandingScreen' && index === 0) {
      return <OutstandingScreen navigation={navigation} route={route} />;
    }
    if (route.key === 'OverdueScreen' && index === 1) {
      return <OverdueScreen navigation={navigation} route={route} />;
    }
    if (route.key === 'AllCustomersScreen' && index === 2) {
      return <AllCustomersScreen navigation={navigation} route={route} />;
    }
    return (
      <GradientView>
        <LoadingSpinner size={'large'} />
      </GradientView>
    );
  };

  const navigateToAddCustomersScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.ADD_CUSTOMER_SCREEN,
    });
  };
  const actions = [
    {
      icon: 'account',
      label: 'Add Customer',
      onPress: () => {
        navigateToAddCustomersScreen();
      },
      style: { backgroundColor: colors.cadetGrey.color },
      color: colors.white.color,
      labelTextColor: colors.white.color,
      labelStyle: { backgroundColor: colors.charlestonGrey.color },
    },
  ];
  return (
    <>
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        // lazy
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
            bounces={false}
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
      <FabGroup actions={actions} />

      {/* {bottomSheetModalState && <CustomerFilterBottomModal />} */}
    </>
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
