import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Pressable,
  Linking,
} from 'react-native';
import {
  AsyncStorageKeys,
  EmitterKeys,
  FeedsModal,
  OrdersAndDashboardInfo,
  PlaceOrderBanner,
  PoweredBy,
  Strings,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
  QuickLinksGroup,
  AppName,
  TopHeader,
  fonts,
  LedgerInfoScroll,
  ACTUAL_WIDTH,
  EmptyCard,
  CheckInModal,
  InviteUserType,
  CheckinModalType,
  MissedCheckinButton,
} from '@zonofi/zono-app';
import {
  EntityType,
  dispatch,
  getCampaigns,
  getDefaultCategory,
  getSelectedAssignedCustomer,
  getSelectedPrincipalAccount,
  getUserData,
  getVisitedCustomers,
  store,
  updateCategoriesChipList,
  updateSelectedChipCategory,
  updateSellerCustomerDetails,
  updateSubCategoriesChipList,
  useAppSelector,
  useGetLoggedInUserType,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCopilot } from 'react-native-copilot';
import { emitter } from '../../app/App';
import UltimateConfig from 'react-native-ultimate-config';
import { useFocusEffect } from '@react-navigation/native';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.84;

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation }) => {
  const [guidedTourComplete, setGuidedTourComplete] = React.useState(true);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = getUserData(store?.getState());
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === 'sales';
  const isPrincipal = loggedInUserType === 'principal';
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const checkinBottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  const handlePressCheckinModal = React.useCallback(() => {
    checkinBottomSheetModalRef.current?.present();
  }, []);

  const isPharmConnect = UltimateConfig.APP == AppName.PHARMCONNECT;
  const selectedAssignedCustomer = useAppSelector(getSelectedAssignedCustomer);
  const visitedCustomersList = useAppSelector(getVisitedCustomers);
  const foundCurrentCustomerInVisitedList = React.useMemo(
    () =>
      visitedCustomersList.find(
        (visitedCustomer) =>
          visitedCustomer?.customerId === selectedAssignedCustomer?.id
      ),
    [visitedCustomersList, selectedAssignedCustomer]
  );

  const { goToNth } = useCopilot();
  const allCampaigns = getCampaigns(store.getState());

  const defaultAllCategory = useAppSelector(getDefaultCategory);

  const filteredCampaigns = React.useMemo(
    () =>
      allCampaigns.filter(
        (campaign) =>
          campaign.principalWorkspaceId ===
          selectedPrincipalAccount.principalWorkspaceId
      ),
    [allCampaigns, selectedPrincipalAccount]
  );

  useFocusEffect(() => {
    dispatch(updateCategoriesChipList([]));
    dispatch(updateSubCategoriesChipList([]));
    dispatch(updateSelectedChipCategory({ ...defaultAllCategory }));
  });

  React.useEffect(() => {
    getData();
  }, []);

  React.useEffect(() => {
    getData();
    const listener = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
        screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
      });
    };

    emitter.on(EmitterKeys.ONLASTPAGECHANGE, listener);

    return () => {
      emitter.off(EmitterKeys.ONLASTPAGECHANGE, listener);
    };
  }, []);

  const navigateToProducts = () => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      //@ts-ignore
      screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
    });
  };
  const navigateToSchemes = () => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      //@ts-ignore
      screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
      params: {
        id: 1,
      },
    });
  };

  const navigateToOrders = () => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      //@ts-ignore
      screen: ZONOAPPROUTES.ORDERS_SCREEN,
    });
  };
  const navigateToReturns = () => {
    navigation.navigate(ZONOAPPROUTES.RETURNS_SCREEN);
  };
  const navigateToInvoice = () => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      //@ts-ignore
      screen: ZONOAPPROUTES.INVOICE_SCREEN,
    });
  };
  const navigateToCart = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const navigateToOrderDetails = (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { orderId, poFileId, importSource, customerId },
    });
  };
  const navigateToReturnDetails = (id: number) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.RETURNS_STACK, {
      screen: ZONOAPPROUTES.RETURN_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const getData = async () => {
    try {
      const value = await getDataFromAsyncStorage(
        AsyncStorageKeys.GUDIDEDTOURCOMPLETE
      );
      const value1 = await getDataFromAsyncStorage(
        AsyncStorageKeys.GUIDEDTOURSKIPPED
      );
      if (value !== null || value1 === 'true') {
        setGuidedTourComplete(true);
      } else {
        setGuidedTourComplete(isPharmConnect ? false : true);
      }
    } catch (e) {}
  };
  const SubHeader = selectedPrincipalAccount?.customerCode && (
    <View style={[globalStyles.flexRow]}>
      <Text
        style={[
          fonts.ttHovesRegular,
          {
            fontSize: 12,
            lineHeight: 14,
            letterSpacing: -0.12,
            color: '#B3B9C4',
          },
        ]}
      >
        ID:{' '}
      </Text>
      <Text
        style={[
          fonts.ttHovesRegular,
          {
            fontSize: 12,
            lineHeight: 14,
            letterSpacing: -0.12,
            color: '#758195',
          },
        ]}
      >
        {selectedPrincipalAccount.customerCode}
      </Text>
    </View>
  );
  const [selectedTab, setSelecteTab] = React.useState(0);

  const subHeaderText = () => {
    if (isPrincipal) {
      return selectedPrincipalAccount.address;
    } else if (isSales) {
      return selectedAssignedCustomer?.physicalAddress?.address1;
    } else {
      return SubHeader;
    }
  };
  const [getCustomerDetails] = useLazySearchCustomerQuery();

  const onClickInfo = () => {
    getCustomerDetails({
      workspaceId: selectedPrincipalAccount?.workspaceId,
      inviteId: String(selectedPrincipalAccount?.inviteId),
      includeInactive: true,
      includeCFA: true,
    })
      .unwrap()
      .then((data) => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CUSTOMER_STACK, {
          screen: ZONOAPPROUTES.SELLER_CUSTOMER_SCREEN,
        });
        dispatch(updateSellerCustomerDetails(data));
      });
  };

  const onWhatsAppClick = () => {
    Linking.openURL(
      `whatsapp://send?phone=${userData?.mobile?.slice(1)}&text=Hi`
    );
  };

  const onshowCallClick = () => {
    Linking.openURL(`tel:${selectedPrincipalAccount?.phone || ''}`);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <StatusBar translucent backgroundColor={'transparent'} />
      <TopHeader
        headerText={selectedPrincipalAccount?.spaceName}
        subHeaderText={subHeaderText()}
        onGoBack={() => {
          navigation?.canGoBack && navigation?.goBack();
        }}
        onCartClick={!isPrincipal && navigateToCart}
        onWhatsAppClick={!(isSales || isPrincipal) && onWhatsAppClick}
        onClikInfoIcon={isPrincipal && onClickInfo}
        onshowCallClick={isPrincipal && onshowCallClick}
      />
      <ScrollView>
        <View
          style={[{ backgroundColor: colors['lightTheme'].blueGray }]}
          onLayout={() => {
            if (!guidedTourComplete) {
              goToNth(2);
            }
          }}
        >
          {isSales && !foundCurrentCustomerInVisitedList && (
            <MissedCheckinButton onPress={handlePressCheckinModal} />
          )}
          <PlaceOrderBanner navigateToProducts={navigateToProducts} />

          <View style={[globalStyles.mT8]}>
            <LedgerInfoScroll />
          </View>
          {filteredCampaigns?.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={[globalStyles.mT16, globalStyles.pH16]}
              contentContainerStyle={[
                globalStyles.pR20,
                globalStyles.alignItemsCenter,
                globalStyles.gap12,
              ]}
            >
              {filteredCampaigns?.map((campaign, index) => (
                <Pressable
                  onPress={() => {
                    navigateToSchemes();
                  }}
                >
                  <Image
                    key={index}
                    source={{ uri: campaign.imgUrl }}
                    style={[
                      {
                        borderRadius: 4,
                        width: IMAGE_DIMENTION,
                        aspectRatio: 3 / 1.6,
                      },
                    ]}
                    resizeMode="stretch"
                  />
                </Pressable>
              ))}
            </ScrollView>
          )}
          <QuickLinksGroup
            navigation={navigation}
            containerStyle={[globalStyles.mT8]}
          />
          <View
            style={[
              globalStyles.flexRow,
              globalStyles.mH12,
              globalStyles.mT12,
              globalStyles.mB15,
              globalStyles.borderRd8,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <Pressable
              style={[
                globalStyles.flex1,
                globalStyles.borderRd8,
                globalStyles.alignItemsCenter,
                globalStyles.justifyContentCenter,
                globalStyles.pV8,
                {
                  backgroundColor:
                    selectedTab === 0
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].white,
                },
              ]}
              onPress={() => setSelecteTab(0)}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  globalStyles.lineHeight20,
                  {
                    color:
                      selectedTab === 0
                        ? colors['lightTheme'].white
                        : '#758195',
                  },
                ]}
              >
                {' '}
                {Strings.VIEW_PLACED_ORDERS}
              </Text>
            </Pressable>
            <Pressable
              style={[
                globalStyles.flex1,
                globalStyles.borderRd8,
                globalStyles.alignItemsCenter,
                globalStyles.justifyContentCenter,
                globalStyles.pV8,
                {
                  backgroundColor:
                    selectedTab === 1
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].white,
                },
              ]}
              onPress={() => setSelecteTab(1)}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  globalStyles.lineHeight20,

                  {
                    color:
                      selectedTab === 1
                        ? colors['lightTheme'].white
                        : '#758195',
                  },
                ]}
              >
                {' '}
                {Strings.DASHBOARDS}{' '}
              </Text>
            </Pressable>
          </View>
          {selectedTab === 0 ? (
            <OrdersAndDashboardInfo
              navigateToOrders={navigateToOrders}
              navigateToOrderDetails={navigateToOrderDetails}
              navigateToReturns={navigateToReturns}
              navigateToReturnDetails={navigateToReturnDetails}
              navigateToInvoices={navigateToInvoice}
            />
          ) : (
            <EmptyCard
              containerStyles={[
                globalStyles.mH12,
                globalStyles.mT12,
                globalStyles.p80,
                globalStyles.mB20,
              ]}
              textStyles={[fonts.ttHovesRegular]}
            />
          )}
          {UltimateConfig.APP === AppName.PHARMCONNECT && (
            <View
              style={[
                globalStyles.flexColAlFlexStartJcCenter,
                globalStyles.mB10,
                globalStyles.mH10,
                globalStyles.gap12,
              ]}
            >
              <Text
                style={[
                  globalStyles.calibriBoldItalic50,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {UltimateConfig.APP === AppName.PHARMCONNECT
                  ? Strings.EMPOWER_DIST
                  : Strings.DIGITIZE_DIST}
              </Text>
              <PoweredBy
                textStyle={[
                  UltimateConfig.APP === AppName.PHARMCONNECT
                    ? globalStyles.poppinRegular12
                    : globalStyles.poppinRegular10,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              />
            </View>
          )}
          <FeedsModal
            ref={bottomSheetModalRef}
            entityTypes={[EntityType.Order, EntityType.Claim]}
            navigation={navigation}
          />
          <CheckInModal
            type={CheckinModalType.HOME_SCREEN}
            ref={checkinBottomSheetModalRef}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
