// @ts-nocheck
import React, { useEffect, useState } from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
  TextInput,
  Dimensions,
  FlatList,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { ActivityIndicator, Divider, useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import EasyIcon from 'react-native-easy-icon';
import { connect } from 'react-redux';
import { SVGS } from '../Assets';
import {
  getSelectedPrincipal,
  ledgerOperations,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
  dispatch,
  updateSelectedPrincipal,
  ListInputItemOptions,
  changeOrderDetailsStatus,
  getAppliedFilters,
} from '@zonofi/seller-store';
import _ from 'lodash';
import { Colors } from '../Invoices/colors';
import PrincipalDropDown from './PrincipalDropdown';
import { AlertMessage } from '../AlertMessage';
import CustomersDropDown from './CustomersDropDown';
import { envConfig } from '@zonofi/seller-helpers';
import SmartFilter from '../SmartFilter/SmartFilter';
import { useRTKStore } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import ReactNativeModal from 'react-native-modal';
import { Strings, colors, fontConfig } from '@zonofi/shared';

const PrincipalHeader = ({
  linkedWorkSpaces,
  disable = false,
  workspaceData,
  getLedgerPartyList,
}) => {
  const theme = useTheme();
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const backbutton = route?.params?.channels ?? false;
  const orderStack = ['order', 'orders', 'orderApp', 'emptyOrder'];
  const ordersApp = orderStack.includes(route.name);
  const claimsApp = route.name === 'claims' || route.name === 'claimApp';
  const schemesApp = route.name === 'schemes' || route.name === 'createScheme';
  const products = route.name === 'products';
  const [show, setShow] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [submitloading, setSubmitLoading] = useState(false);
  const [buttonVariant, setButtonVariant] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchKey] = useState('');
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(searchKey);
  const { dispatchAppliedFilters, selectCommerceRoute, dispatchSearchKey } =
    useRTKStore();
  const commerceRoute = selectCommerceRoute();

  console.log(commerceRoute, route.name, 'selectCommerceRoute');

  useEffect(() => {
    if (route.name?.includes('orders')) {
      if (commerceRoute?.route === 'orderDetails')
        if (commerceRoute?.queryParams === 'WaitingForCNF')
          setButtonVariant('ConfirmOrder');
        else setButtonVariant('');
      else setButtonVariant('CreateOrder');
    } else {
      setButtonVariant('');
    }
  }, [route, commerceRoute]);

  const handleSubmitOrder = async () => {
    setSubmitLoading(true);
    const payload = {
      workspaceId: selectedPrincipal.principalWorkspaceId,
      //bad Patch
      orderId: orderId,
      status: 'Confirmed',
    };
    await dispatch(changeOrderDetailsStatus(payload));
    AlertMessage('Success', `Order ${orderId} updated successfully`, true);
    setSubmitLoading(false);
  };
  const NewAppPrincipalIds: string[] = envConfig
    .getConfigValue('NEW_COMMERCE_APP_PIDs')
    ?.split(',');

  const navigateTo = (screen, params) => {
    navigation.reset({
      routes: [{ name: 'Principal' }],
    });
    navigation.navigate(screen, params);
  };

  useEffect(() => {
    dispatchAppliedFilters(appliedFilters);
  }, [appliedFilters]);

  React.useEffect(() => {
    if (!selectedPrincipal?.id && !_.isEmpty(linkedWorkSpaces)) {
      dispatch(
        updateSelectedPrincipal({
          customerName: linkedWorkSpaces[0].spaceName,
          id: linkedWorkSpaces[0].id,
          inviteId: linkedWorkSpaces[0].inviteId,
          principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
          spaceName: linkedWorkSpaces[0].spaceName,
          workspaceId: linkedWorkSpaces[0]?.clientWorkspaceId,
        })
      );
    }
    if (
      route?.name === 'order' &&
      workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3'
    ) {
      dispatch(
        updateSelectedPrincipal({
          id: '',
          customerName: 'All',
          workspaceId: '',
        })
      );
    }

    navigation.reset({
      routes: [{ name: 'Principal' }],
    });
  }, []);

  const renderSearch = () => {
    return (
      <View style={styles.searchBarView}>
        <View style={styles.inputView}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Search product..."
            placeholderTextColor="#9295a5"
            style={[
              {
                color: 'white',
                paddingVertical: 0,
                width: '21rem',
              },
            ]}
          />
          <Icon
            name="close"
            type="antdesign"
            size={20}
            color={'#9295A5'}
            onPress={() => {
              setText('');
              dispatchSearchKey('');
            }}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity onPress={() => dispatchSearchKey(text)}>
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setIsSearchActive(false);
            dispatchSearchKey('');
          }}
        >
          <img src={SVGS.CloseIconSVG} alt="" height="20px" />
        </TouchableOpacity>
      </View>
    );
  };

  const headerOptions = [
    {
      name: 'Ledger',
      onPress: () => navigateTo('ledger', ''),
      routeName: 'ledger',
    },
    {
      name: 'Cheque Book',
      onPress: () => navigateTo('checkBook', ''),
      routeName: 'checkBook',
    },
    {
      name: 'Orders',
      onPress: () => {
        !NewAppPrincipalIds?.includes(selectedPrincipal?.principalWorkspaceId)
          ? navigateTo('orders')
          : navigateTo('order');
      },
      routeName: 'orders',
    },
    {
      name: 'Claims',
      onPress: () => navigateTo('claims'),
      routeName: 'claims',
    },
    {
      name: 'Products',
      onPress: () => navigateTo('products'),
      routeName: 'products',
    },
    {
      name: 'Schemes',
      onPress: () => navigateTo('schemes'),
      routeName: 'schemes',
    },
  ];

  const routeConditional = (routeName: string) => {
    switch (routeName) {
      case 'orders':
        return ordersApp;
      case 'ledger':
        return route.name === 'ledger';
      case 'checkBook':
        return route.name === 'checkBook';
      case 'claims':
        return claimsApp;
      case 'schemes':
        return schemesApp;
      case 'products':
        return products;
      default:
        break;
    }
  };

  const cartSummaryItems = [
    {
      title: Strings.TOTAL_SKU_COUNT,
      amount: '25',
    },
    {
      title: Strings.TOTAL_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', '50,000'),
    },

    {
      title: Strings.NET_ORDER_VALUE,
      amount: Strings.AMOUNT_RUPPES.replace('X', '50,000'),
    },
  ];


  const cartItems = [
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199
    },
    {
      skuId: '834AE36442',
      productName: 'Goodknight Active +Coil (Low Smoke)',
      productDescription: 'Pack of 12',
      productQty: 10,
      discount: true,
      originalAmount: 2900,
      discountedAmount: 2199
    }
  ]

  return (
    <View style={[styles.mainView]}>
      <Animated.View>
        <View style={[styles.animatedMainView]}>
          {backbutton && (
            <Pressable
              onPress={() => navigation.goBack()}
              style={{
                justifyContent: 'center',
              }}
            >
              <Icon
                name="chevron-back"
                color={colors.zonoWhite}
                size={32}
                style={{ alignItems: 'center', justifyContent: 'center' }}
              />
            </Pressable>
          )}
          {route.name !== 'principalLedger' && (
            <View>
              <PrincipalDropDown
                selectedLinkedWorkSpace={selectedPrincipal}
                linkedWorkSpaces={linkedWorkSpaces ?? []}
                show={show}
                setShow={setShow}
                disable={disable}
              />
            </View>
          )}

          {disable ? (
            <View style={[styles.tabView]}>
              <View
                style={{
                  marginLeft: route?.name !== 'principalLedger' ? '26%' : '10%',
                }}
              >
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,

                    fonts.bold,
                    route.name === 'ledger' ? styles.selectedTab : styles.tab,
                    styles.paddingLeftTwenty,
                  ]}
                >
                  Ledger
                </Text>
                {route.name === 'ledger' && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    route.name === 'checkBook'
                      ? styles.selectedTab
                      : styles.tab,
                    styles.paddingLeftTwenty,
                  ]}
                >
                  Cheque Book
                </Text>
                {route.name === 'checkBook' && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    ordersApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Orders
                </Text>
                {ordersApp && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    claimsApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Claims
                </Text>
                {claimsApp && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
              <View style={{ marginLeft: '26%' }}>
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    fonts.bold,
                    claimsApp ? styles.selectedTab : styles.tab,
                  ]}
                >
                  Products
                </Text>
                {products && (
                  <View
                    style={[
                      styles.selectedTabHighlighter,
                      styles.marginLeftTwenty,
                    ]}
                  />
                )}
              </View>
            </View>
          ) : (
            <View style={styles.tabView}>
              {headerOptions.map((val) => (
                <TouchableOpacity
                  style={{ marginLeft: '26%' }}
                  onPress={val.onPress}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,
                      fonts.bold,
                      routeConditional(val.routeName)
                        ? styles.selectedTab
                        : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    {val.name}
                  </Text>
                  {routeConditional(val.routeName) && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </Animated.View>
      {products && (
        <View
          style={{
            marginHorizontal: '3%',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {!isSearchActive ? (
            <>
              <TouchableOpacity
                onPress={() => {
                  setIsSearchActive(true);
                }}
                style={styles.searchButton}
              >
                <img src={SVGS.SearchIcon} />
              </TouchableOpacity>
              <SmartFilter
                listInputItemOptions={[ListInputItemOptions.productsFacets]}
              />
            </>
          ) : (
            renderSearch()
          )}
        </View>
      )}
      <TouchableOpacity
        style={{
          backgroundColor: 'grey',
          padding: 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 10,
          marginRight: 60,
        }}
        onPress={() => {
          setOpen(true);
        }}
      >
        <EasyIcon name="shopping-cart" type="feather" color="white" size={22} />
      </TouchableOpacity>
      {
        // ordersApp &&
        //   !NewAppPrincipalIds?.includes(
        //     selectedPrincipal?.principalWorkspaceId
        //   ) &&
        buttonVariant !== '' && (
          <TouchableOpacity
            style={{
              backgroundColor: '#5BBE84',
              width: 141,
              height: 34,
              borderRadius: 4,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              marginRight: buttonVariant === 'ConfirmOrder' ? '3.7%' : '2%',
            }}
            onPress={async () => {
              buttonVariant === 'ConfirmOrder'
                ? await handleSubmitOrder()
                : linkTo(`/admin/principal/emptyOrder`);
            }}
          >
            {buttonVariant === 'ConfirmOrder' ? (
              submitloading ? (
                <ActivityIndicator size={'small'} color={'#FFFFFF'} />
              ) : (
                <Text style={[{ color: 'white', paddingLeft: 8 }]}>
                  Confirm Order
                </Text>
              )
            ) : (
              <Text style={[{ color: 'white', paddingLeft: 8 }]}>
                Create Order
              </Text>
            )}
          </TouchableOpacity>
        )
      }
      {schemesApp && buttonVariant === 'CreateScheme' && (
        <TouchableOpacity
          style={{
            backgroundColor: '#5BBE84',
            width: 141,
            height: 34,
            borderRadius: 4,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            marginRight: '2%',
          }}
          onPress={() => {
            linkTo('/admin/principal/createScheme');
          }}
        >
          <Text style={[{ color: 'white', paddingLeft: 8 }]}>
            Create Scheme
          </Text>
        </TouchableOpacity>
      )}
      <ReactNativeModal
        coverScreen={false}
        isVisible={open}
        animationIn={'slideInRight'}
        animationOut={'slideOutRight'}
        swipeDirection={'right'}
        onSwipeStart={() => {
          console.log('sipperr webent');
          setOpen(false);
        }}
        onBackdropPress={() => {
          setOpen(false);
        }}
        style={{ flexDirection: 'row', justifyContent: 'flex-end', margin: 0 }}
      >
        <View
          style={[styles.blur, { height: Dimensions.get('screen').height }]}
        />
        <View
          style={{
            backgroundColor: 'blue',
            flexDirection: 'row',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              flexDirection: 'column',
              flex: 1,
              height: '100vh',
              backgroundColor: colors.gunMetal.primary,
            }}
          >
            <View
              style={{
                justifyContent: 'space-between',
                alignItems: 'center',
                flexDirection: 'row',
                marginHorizontal: 20,
                marginVertical: 17,
              }}
            >
              <Text
                style={{
                  ...fontConfig.default.regular,
                  color: colors.white.color,
                  fontSize: 22,
                }}
              >
                {Strings.YOUR_CART}
              </Text>
              <EasyIcon
                name="closecircle"
                type={'antdesign'}
                color={colors.onyx.color}
                size={21}
                onPress={() => {
                  console.log('pop');
                  setOpen(false);
                }}
              />
            </View>
            <Divider style={styles.divider} />

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              {cartSummaryItems.map((val) => (
                <View
                  style={{
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // padding: 30,
                    marginVertical: 20,
                    paddingHorizontal: 20,
                    borderRightWidth: 2,
                    borderRightColor: 'white',
                  }}
                >
                  <Text
                    style={{
                      color: colors.metallicSilver.color,
                      ...fontConfig.default.regular,
                      fontSize: 12,
                    }}
                  >
                    {val.title}
                  </Text>
                  <Text
                    style={{
                      color: colors.white.color,
                      ...fontConfig.default.regular,
                      fontSize: 18,
                    }}
                  >
                    {val.amount}
                  </Text>
                </View>
              ))}
            </View>
            <FlatList
              data={cartItems}
              renderItem={({ index, item, separators }) => (
                <View style={{ flexDirection: 'row', justifyContent: '' }}>
                </View>
              )}
            />
          </View>
        </View>
      </ReactNativeModal>
    </View>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTab: {
    color: '#E85B49',
    textTransform: 'capitalize',
    paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#E85B49',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '8vh',
  },
  leftView: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  headerLeftText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    color: Colors.zonoWhite,
    marginLeft: 15,
  },
  rightView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '35%',
  },
  rightViewMarginRightDateRange: {
    marginRight: '3%',
  },
  rightViewMarginRight: {
    marginRight: '-1%',
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateRangePickerView: {
    height: '56%',
  },
  dateRangePickerViewDateRange: {
    width: '58%',
  },
  dateRangePickerViewDateOther: {
    width: '30%',
  },
  recordPaymentPresseble: {
    width: '35%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '1%',
  },
  recordPaymentLinearGradient: {
    marginLeft: '2%',
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '55%',
    alignItems: 'center',
  },
  buttonStyle: {
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  recordPaymentText: {
    fontSize: RFPercentage(1),
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  moreVertIcon: {
    width: '10%',
    height: '55%',
    marginLeft: '0.5rem',
    marginRight: '1.2rem',
  },
  moreOptionsView: {
    flex: 1,
    flexDirection: 'column',
    height: 120,
    width: 190,
    backgroundColor: Colors.zonoMidnightSkyBackground,
    padding: 12,
    borderRadius: 10,
  },
  moreOptionLabel: {
    fontFamily: 'Fira Sans',
    fontSize: 10,
    color: Colors.zonoDarkGrey,
    marginBottom: 15,
  },
  moreOptionTouchable: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  moreOptionText: {
    fontFamily: 'Fira Sans',
    fontSize: 14,
    color: Colors.zonoWhite,
  },
  searchButton: {
    height: 18,
    width: 18,
    marginRight: 10,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputView: {
    width: '30vw',
    borderColor: '#292933',
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    backdropFilter: 'blur(5px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
});

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const linkedWorkSpaces = linkedWorkspacesOperations
    ?.getAllLinkedWorkspaces()
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  return {
    workspaceData,
    user,
    linkedWorkSpaces,
  };
};
const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};

export default connect(mapStateToProps, mapDispatchToProps)(PrincipalHeader);
