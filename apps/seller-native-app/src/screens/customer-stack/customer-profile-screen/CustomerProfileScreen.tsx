import { CustomerStackNavProps } from '../../../navigation';
import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import {
  colors,
  FabGroup,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerInvoiceList,
  LedgerList,
  OutstandingInvoiceAmountCard,
  UserAccountDetails,
} from '@zonofi/seller-customer-stack';
import { areNil, SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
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
  getWorkspace,
  updateAmountToPay,
  useGetCustomerInvoicesMutation,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import { heightPercentageToDP } from 'react-native-responsive-screen';

export const CustomerProfileScreen: React.FC<
  CustomerStackNavProps<'CustomerProfileScreen'>
> = ({ navigation }) => {
  const [request, response] = useGetCustomerInvoicesMutation();
  const [paymentRequest, paymentResponse] = useLazyGetPaymentLinkQuery();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const workspaceDetails = useAppSelector(getWorkspace);
  const [visible, setVisible] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!areNil([customerItem.sellerWorkspaceId, customerItem.inviteId])) {
      request({
        sellerWorkspaceId: customerItem.sellerWorkspaceId,
        inviteId: customerItem.inviteId,
        includeDueInvoice: true,
        includeInvoiceDetails: true,
        includeLastPayment: true,
      });
      paymentRequest({
        workspaceId: workspaceDetails?.id,
        inviteId: customerItem.inviteId,
      });
    }
  }, [customerItem]);
  const customerDetails = response?.data?.customers[0];
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: SELLER_NATIVE_APP_ROUTES.INVOICE_LIST, title: 'Invoices' },
    { key: SELLER_NATIVE_APP_ROUTES.PAYMENT_LIST, title: 'Payments' },
    { key: SELLER_NATIVE_APP_ROUTES.LEDGER_LIST, title: 'Ledgers' },
    {
      key: SELLER_NATIVE_APP_ROUTES.PROFILE_ACCOUNT_DETAILS,
      title: 'Profile And Account Details',
    },
  ]);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.QRCODE_SCREEN,
    });
  };
  const navigateToRecordPaymentScreen = () => {
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.RECORD_PAYMENT_SCREEN,
    });
  };
  const Invoices = () => (
    <View>
      <CustomerInvoiceList
        navigate={navigate}
        onCustomerInvoiceItemPress={presentModal}
      />
    </View>
  );

  const Payments = () => (
    <View style={styles.tabBarView}>
      <CustomerPaymentList navigate={() => {}} />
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

  const renderScene = SceneMap({
    InvoiceList: Invoices,
    PaymentList: Payments,
    LedgerList: Ledgers,
    ProfileAccountDetails: ProfileAccountDetails,
  });
  return (
    <GradientView style={styles.container}>
      <OutstandingInvoiceAmountCard
        onPress={() => {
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
                renderLabel={({ focused, route }) => (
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
      <FabGroup
        actions={[
          {
            icon: 'plus',
            label: 'pay now',
            onPress: () => {
              {
                if (customerDetails) {
                  if (customerDetails.outStandingBalance) {
                    dispatch(
                      updateAmountToPay(customerDetails?.outStandingBalance)
                    );

                    navigateToRecordPaymentScreen();
                  }
                  setVisible(false);
                }
              }
            },
          },
        ]}
        style={{ paddingBottom: heightPercentageToDP(10) }}
        visible={visible}
      />
      <RecordPaymentBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={navigate}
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
