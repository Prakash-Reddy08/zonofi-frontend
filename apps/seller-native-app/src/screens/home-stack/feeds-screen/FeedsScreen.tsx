import { HomeSideBarStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  TabView,
  SceneMap,
  SceneRendererProps,
  TabBar,
  TabBarIndicator,
  TabBarItem,
} from 'react-native-tab-view';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { widthPercentageToDPBoundsViewPort } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import {
  CustomerInvoiceList,
  OutstandingInvoiceAmountCard,
  UserAccountDetails,
} from '@zonofi/seller-customer-stack';

export const FeedsScreen: React.FC<HomeSideBarStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: SELLER_NATIVE_APP_ROUTES.INVOICE_LIST, title: 'Invoices' },
    { key: SELLER_NATIVE_APP_ROUTES.LEDGER_LIST, title: 'Ledger' },
    {
      key: SELLER_NATIVE_APP_ROUTES.PROFILE_ACCOUNT_DETAILS,
      title: 'Profile And Account Details',
    },
  ]);

  const Invoices = () => (
    <View style={styles.tabBarView}>
      <CustomerInvoiceList navigate={() => {}} />
    </View>
  );

  const Ledgers = () => <View style={styles.tabBarView}></View>;

  const ProfileAccountDetails = () => (
    <View style={styles.tabBarView}>
      <UserAccountDetails />
    </View>
  );

  const renderScene = SceneMap({
    InvoiceList: Invoices,
    LedgerList: Ledgers,
    ProfileAccountDetails: ProfileAccountDetails,
  });

  return (
    <GradientView style={styles.container}>
      <OutstandingInvoiceAmountCard />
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
              const width = props.getTabWidth(navigationState.index) - 24;
              return <TabBarIndicator {...props} width={width} />;
            }}
            renderTabBarItem={(props) => (
              <TabBarItem
                {...props}
                renderLabel={({ color, focused, route }) => (
                  <Text
                    style={[
                      styles.label,
                      {
                        fontWeight: focused
                          ? fontConfig.default.semiBold.fontWeight
                          : fontConfig.default.regular.fontWeight,
                        color: focused
                          ? colors.white.color
                          : colors.philippineGrey.color,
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
    </GradientView>
  );
};

const styles = StyleSheet.create({
  focused: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
  },
  unfocused: {
    ...fontConfig.default.regular,
    color: colors.philippineGrey.color,
    fontSize: 14,
  },
  indicatorStyle: {
    backgroundColor: colors.venetianRed.color,
    height: 3,
    left: 12,
    borderRadius: 6,
  },
  tabStyle: {
    width: 'auto',
  },
  tabBarStyle: {
    backgroundColor: colors.darkGunmetal.primary,
  },
  label: {
    fontFamily: fontConfig.default.regular.fontFamily,
    fontSize: 14,
  },
  tabBarView: { flex: 1, backgroundColor: 'transparent' },
  container: { paddingHorizontal: 0, paddingVertical: 0 },
});
