import { CustomerStackNavProps } from '../../../navigation';
import React from 'react';
import { Text, StyleSheet, View, ScrollView } from 'react-native';
import {
  colors,
  FabGroup,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerInvoiceList,
  LedgerList,
  LedgerTabOptions,
  OutstandingInvoiceAmountCard,
  UserAccountDetails,
} from '@zonofi/seller-customer-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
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
import {
  getCustomerInvoiceItemData,
  updateAmountToPay,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import { LoadingSpinner } from '@zonofi/shared';
import { AnimatedHeader, Strings } from '@zonofi/shared';
import { Animated, useWindowDimensions } from 'react-native';

export const CustomerProfileScreen: React.FC<
  CustomerStackNavProps<'CustomerProfileScreen'>
> = ({ navigation }) => {
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const dispatch = useDispatch();
  const scrollPosition = React.useRef(new Animated.Value(0)).current;
  const { width } = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: SELLER_NATIVE_APP_ROUTES.INVOICE_LIST, title: 'Invoices' },
    { key: SELLER_NATIVE_APP_ROUTES.PAYMENT_LIST, title: 'Payments' },
    { key: SELLER_NATIVE_APP_ROUTES.LEDGER_LIST, title: 'Ledger' },
    {
      key: SELLER_NATIVE_APP_ROUTES.PROFILE_ACCOUNT_DETAILS,
      title: 'Account Details',
    },
  ]);

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const closeModal = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);
  const [selectedTab, setSelectedTab] = React.useState(0);

  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.QRCODE_SCREEN,
    });
  };
  const navigateToPaymentReceiptScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN,
    });
  };

  const navigateToRecordManually = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.MANUAL_PAYMENT_SCREEN,
    });
  };

  const navigateToRecordPaymentScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_STACK, {
      screen: SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN,
    });
  };

  const navigateToPaymentDetailsScreen = (id: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN,
      params: { paymentId: id, fromCustomer: true },
    });
  };

  const navigateToAddCustomersScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.CUSTOMERSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.ADD_CUSTOMER_SCREEN,
    });
  };
  const Invoices = () => (
    <View>
      <CustomerInvoiceList
        navigate={navigate}
        onCustomerInvoiceItemPress={presentModal}
        navigateToRecordManually={navigateToRecordManually}
      />
    </View>
  );

  const Payments = () => (
    <View style={styles.tabBarView}>
      <CustomerPaymentList
        navigate={navigateToPaymentDetailsScreen}
        includeInviteId={true}
        dateFilterDates={{
          startDate: '',
          endDate: '',
        }}
      />
    </View>
  );

  const Ledgers = () => (
    <View style={styles.tabBarView}>
      <LedgerList />
    </View>
  );

  const ProfileAccountDetails = () => (
    <View style={styles.tabBarView}>
      <UserAccountDetails />
    </View>
  );

  const renderScene = ({ route }) => {
    if (route.key === SELLER_NATIVE_APP_ROUTES.INVOICE_LIST && index === 0) {
      return <Invoices />;
    }
    if (route.key === SELLER_NATIVE_APP_ROUTES.PAYMENT_LIST && index === 1) {
      return <Payments />;
    }
    if (route.key === SELLER_NATIVE_APP_ROUTES.LEDGER_LIST && index === 2) {
      return <Ledgers />;
    }
    if (
      route.key === SELLER_NATIVE_APP_ROUTES.PROFILE_ACCOUNT_DETAILS &&
      index === 3
    ) {
      return <ProfileAccountDetails />;
    }
    return (
      <GradientView>
        <LoadingSpinner size={'large'} />
      </GradientView>
    );
  };

  const actions =
    customerItem?.outStandingBalance > 0
      ? [
          {
            icon: 'clock-outline',
            label: 'Record Payment',
            onPress: () => {
              dispatch(updateAmountToPay(customerItem?.outStandingBalance));
              navigateToRecordPaymentScreen();
            },
            style: { backgroundColor: colors.cadetGrey.color },
            color: colors.white.color,
            labelTextColor: colors.white.color,
            labelStyle: { backgroundColor: colors.charlestonGrey.color },
          },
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
        ]
      : [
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
    <GradientView style={styles.container}>
      <AnimatedHeader
        scrollPosition={scrollPosition}
        selectedTab={routes[selectedTab].title}
      />
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={1}
        contentContainerStyle={[
          styles.scrollContainer,
          { width: width, flexGrow: 1 },
        ]}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        bounces={false}
      >
        <OutstandingInvoiceAmountCard
          onPress={() => {
            //@ts-ignore
            navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
              screen: SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN,
            });
          }}
        />
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          renderTabBar={({ jumpTo, layout, navigationState, position }) => (
            <>
              <TabBar
                jumpTo={jumpTo}
                layout={layout}
                navigationState={navigationState}
                position={position}
                indicatorStyle={styles.indicatorStyle}
                renderIndicator={(props) => {
                  setSelectedTab(navigationState.index);
                  const width = props.getTabWidth(navigationState.index) - 24;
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
                              ? colors.crayolaGreen.color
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
              {index === 2 && (
                <LedgerTabOptions
                  customerInviteId={customerItem?.inviteId}
                  search={false}
                />
              )}
            </>
          )}
        />
      </Animated.ScrollView>
      <FabGroup actions={actions} />
      <RecordPaymentBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={navigateToPaymentReceiptScreen}
        closeModal={closeModal}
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
    backgroundColor: colors.crayolaGreen.color,
    height: 3,
    left: 12,
    borderRadius: 6,
  },
  tabStyle: {
    width: 'auto',
  },
  tabBarStyle: {
    backgroundColor: 'transparent',
    marginBottom: hp(1),
    height: hp(6),
  },
  label: {
    fontFamily: fontConfig.default.regular.fontFamily,
    fontSize: 14,
  },
  tabBarView: { flex: 1, backgroundColor: 'transparent' },
  container: { paddingHorizontal: 0, paddingVertical: 0 },
  scrollContainer: {
    alignItems: 'center',
    minHeight: hp('100%'),
  },
});
