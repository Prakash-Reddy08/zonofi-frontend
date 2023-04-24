//@ts-nocheck
import React, { useState, useContext } from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
  TextInput,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SVGS } from '../Assets';
import _ from 'lodash';
import { Colors } from '../Invoices/colors';
import PrincipalDropDown from './PrincipalDropdown';
import CustomersDropDown from './CustomersDropDown';
import SmartFilter from '../SmartFilter/SmartFilter';
import LinearGradient from 'react-native-linear-gradient';
import {
  dispatch,
  getSelectedPrincipalAccount,
  ListInputItemOptions,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  getWorkspace,
  getLinkedWorkspaces,
  getActiveOrder,
  toggleCartModal,
} from '@zonofi/seller-rtk-store';
import { colors, getConfigValue, ThemeContext } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

const PrincipalHeader = ({ disable = false }) => {
  const theme1 = useTheme() as any;
  const { fonts, fontSize } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const route = useRoute() as any;
  const navigation = useNavigation();
  const backbutton = route?.params?.channels ?? false;
  const orderStack = ['order', 'orders', 'orderApp', 'emptyOrder'];
  const ordersApp = orderStack.includes(route.name);
  const claimsApp = route.name === 'claims' || route.name === 'claimApp';
  const schemesApp = route.name === 'schemes' || route.name === 'createScheme';
  const products = route.name === 'products';
  const [show, setShow] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [text, setText] = useState('');
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const activeOrder = useAppSelector(getActiveOrder);
  const cartCount = activeOrder?.orderLine?.length ?? 0;
  // const { dispatchAppliedFilters, selectCommerceRoute, dispatchSearchKey } =
  //   useRTKStore();
  // const commerceAppParams = useAppSelector(getCommerceAppParams);

  // function observeStore(
  //   store: RootState,
  //   onChange: (currentState: RootState) => void
  // ) {
  //   let currentState;
  //   const handleChange = () => {
  //     const nextState = rtkStore.getState().miscellaneous.appParams;
  //     if (nextState !== currentState) {
  //       currentState = nextState;
  //       onChange(currentState);
  //     }
  //   };
  //   const unsubscribe = store.subscribe(handleChange);
  //   handleChange();
  //   return unsubscribe;
  // }

  // useEffect(() => {
  //   const i = observeStore(rtkStore, (current: RootState) => {
  //     if (route !== current?.route)
  //       dispatch(
  //         updateCommerceAppParams({
  //           route: current?.route,
  //           queryParams: current?.queryParams,
  //         })
  //       );
  //   });
  //   return () => {
  //     i();
  //   };
  // }, []);

  // const handleSubmitOrder = async () => {
  //   setSubmitLoading(true);
  //   const payload = {
  //     workspaceId: selectedPrincipal.principalWorkspaceId,
  //     orderId: commerceAppParams?.queryParams,
  //     status: 'Confirmed',
  //   };
  //   await dispatch(changeOrderDetailsStatus(payload));
  //   linkTo('/admin/principal/orders');

  //   AlertMessage(
  //     'Success',
  //     `Order ${commerceAppParams?.queryParams} updated successfully`,
  //     true
  //   );
  //   setSubmitLoading(false);
  // };

  const NewAppPrincipalIds: string[] = getConfigValue(
    'NEW_COMMERCE_APP_PIDs'
  )?.split(',');

  const navigateTo = (screen, params) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'Principal' }],
    });
    //@ts-ignore
    navigation.navigate(screen, params);
    setIsSearchActive(false);
    setText('');
    dispatch(updateSearchKey(''));
  };

  // useEffect(() => {
  //   dispatchAppliedFilters(appliedFilters);
  // }, [appliedFilters]);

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
      //@ts-ignore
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
            placeholder="Search..."
            placeholderTextColor="#9295a5"
            style={[
              {
                color: 'white',
                paddingVertical: 0,
                width: '8vw',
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
              dispatch(updateSearchKey(''));
            }}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity onPress={() => dispatch(updateSearchKey(text))}>
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setIsSearchActive(false);
            setText('');
            dispatch(updateSearchKey(''));
          }}
        >
          <img src={SVGS.CloseIconSVG} alt="" height="20px" />
        </TouchableOpacity>
      </View>
    );
  };

  return workspaceData?.id !== '7d31d883-2c7d-4b36-9101-0d74293aa5e3' ? (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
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
                  type="ionicon"
                  name="chevron-back"
                  color={colors.zonoWhite.color}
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
                    marginLeft:
                      route?.name !== 'principalLedger' ? '20%' : '10%',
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
                <View style={{ marginLeft: '15%' }}>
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
                <TouchableOpacity
                  style={{
                    marginLeft:
                      route?.name !== 'principalLedger' ? '20%' : '10%',
                  }}
                  onPress={() => {
                    navigateTo('ledger', '');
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
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '15%' }}
                  onPress={() => {
                    navigateTo('checkBook', {
                      id: 'dae6eca3-fea6-48ee-acb3-8f2cc6e633fa',
                    });
                  }}
                >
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
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '15%' }}
                  onPress={() => {
                    !NewAppPrincipalIds?.includes(selectedPrincipal?.sellerId)
                      ? navigateTo('orders')
                      : navigateTo('order');
                  }}
                >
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
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '15%' }}
                  onPress={() => {
                    navigateTo('claims');
                  }}
                >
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
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '15%' }}
                  onPress={() => {
                    navigateTo('products');
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,
                      fonts.bold,
                      products ? styles.selectedTab : styles.tab,
                      styles.paddingLeftTwenty,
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
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '15%' }}
                  onPress={() => {
                    navigateTo('schemes');
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,
                      fonts.bold,
                      schemesApp ? styles.selectedTab : styles.tab,
                    ]}
                  >
                    Schemes
                  </Text>
                  {schemesApp && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
              </View>
            )}
          </View>
        </Animated.View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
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
                    listInputItemOptions={[ListInputItemOptions.products]}
                  />
                </>
              ) : (
                renderSearch()
              )}
            </View>
          )}
          <TouchableOpacity
            style={{
              backgroundColor: theme.datepicker.background,
              padding: 10,
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 10,
              marginRight: 60,
            }}
            disabled={cartCount === 0}
            onPress={() => dispatch(toggleCartModal())}
          >
            {cartCount > 0 && (
              <View
                style={{
                  backgroundColor: '#EB7554',
                  height: 30,
                  width: 30,
                  borderRadius: 25,
                  alignSelf: 'flex-end',
                  marginLeft: 22,
                  position: 'absolute',
                  top: -7,
                  left: 11,
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    color: '#ffffff',
                    textAlign: 'center',
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  {cartCount}
                </Text>
              </View>
            )}
            <Icon
              name="shopping-cart"
              type="feather"
              color={theme.text.primary}
              size={22}
            />
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  ) : (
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
                type="ionicon"
                name="chevron-back"
                color={colors.zonoWhite.color}
                size={32}
                style={{ alignItems: 'center', justifyContent: 'center' }}
              />
            </Pressable>
          )}
          {route.name !== 'principalLedger' && (
            <View>
              <CustomersDropDown
                disable={
                  selectedPrincipal?.customerName === 'All' &&
                  selectedPrincipal.id === ''
                }
                selectedLinkedWorkSpace={selectedPrincipal}
                linkedWorkSpaces={linkedWorkSpaces ?? []}
                show={show}
                setShow={setShow}
                workspaceId={workspaceData?.id}
              />
            </View>
          )}

          <View style={styles.tabView}>
            <TouchableOpacity
              style={{
                marginLeft: route?.name !== 'principalLedger' ? '20%' : '10%',
              }}
              onPress={() => {
                navigateTo('ledger', '');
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
            </TouchableOpacity>

            <TouchableOpacity
              style={{ marginLeft: '50%' }}
              onPress={() => {
                navigateTo('orders');
              }}
            >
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
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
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
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
    width: '99%',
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
    width: '12vw',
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
});

export default PrincipalHeader;
