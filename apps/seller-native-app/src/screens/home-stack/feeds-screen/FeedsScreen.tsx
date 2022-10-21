import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
import {
  TabView,
  SceneMap,
  SceneRendererProps,
  TabBar,
  TabBarIndicator,
} from 'react-native-tab-view';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { widthPercentageToDPBoundsViewPort } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { colors, fontConfig } from '@zonofi/seller-design-system';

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
    <View
      style={{ height: heightPercentageToDP(50), backgroundColor: '#ff4081' }}
    />
  );

  const Ledgers = () => (
    <View
      style={{ height: heightPercentageToDP(50), backgroundColor: '#673ab7' }}
    />
  );

  const ProfileAccountDetails = () => (
    <View
      style={{ height: heightPercentageToDP(50), backgroundColor: '#ff4081' }}
    />
  );

  const renderScene = SceneMap({
    InvoiceList: Invoices,
    LedgerList: Ledgers,
    ProfileAccountDetails: ProfileAccountDetails,
  });

  return (
    <View style={{ flex: 1, backgroundColor: 'green' }}>
      <TouchableOpacity>
        <Text>Feeds Screen</Text>
      </TouchableOpacity>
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
            scrollEnabled={true}
            style={{
              backgroundColor: 'black',
            }}
            gap={30}
            tabStyle={{
              width: 'auto',
            }}
            labelStyle={{
              ...fontConfig.default.semiBold,
              color: colors.white.color,
              fontSize: 14,
            }}
          />
        )}
      />
    </View>
  );
};
