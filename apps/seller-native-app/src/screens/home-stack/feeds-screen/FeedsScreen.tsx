import { HomeStackNavProps } from '../../../navigation/stack-param-list';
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
  LedgerList,
  OutstandingInvoiceAmountCard,
} from '@zonofi/seller-customer-stack';

export const FeedsScreen: React.FC<HomeStackNavProps<'FeedsScreen'>> = ({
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
    <View style={{ flex: 1, backgroundColor: 'transparent' }}>
      <LedgerList />
    </View>
  );

  const Ledgers = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
  );

  const ProfileAccountDetails = () => (
    <View style={{ flex: 1, backgroundColor: '#ff4081' }} />
  );

  const renderScene = SceneMap({
    InvoiceList: Invoices,
    LedgerList: Ledgers,
    ProfileAccountDetails: ProfileAccountDetails,
  });

  return (
    <GradientView style={{ paddingHorizontal: 0, paddingVertical: 0 }}>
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
            indicatorStyle={{
              backgroundColor: colors.venetianRed.color,
              height: 3,
              left: 12,
              borderRadius: 6,
            }}
            renderIndicator={(props) => {
              const width = props.getTabWidth(navigationState.index) - 24;
              return <TabBarIndicator {...props} width={width} />;
            }}
            renderTabBarItem={(props) => (
              <TabBarItem
                {...props}
                renderLabel={({ color, focused, route }) => (
                  <Text
                    style={{
                      fontFamily: fontConfig.default.regular.fontFamily,

                      fontWeight: focused
                        ? fontConfig.default.semiBold.fontWeight
                        : fontConfig.default.regular.fontWeight,
                      color: focused
                        ? colors.white.color
                        : colors.philippineGrey.color,
                      fontSize: 14,
                    }}
                    key={route.title}
                  >
                    {route.title}
                  </Text>
                )}
              />
            )}
            scrollEnabled={true}
            style={{
              backgroundColor: colors.darkGunmetal.primary,
            }}
            gap={30}
            tabStyle={{
              width: 'auto',
            }}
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
});
