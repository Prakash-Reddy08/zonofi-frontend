// @ts-nocheck
import React, { useContext, useEffect, useState } from 'react';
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
import { ActivityIndicator, useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation, useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { connect } from 'react-redux';
import { SVGS } from '../Assets';
import { Api } from '@zonofi/seller-rtk-store';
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
import { AppliedSmartFilterView } from '../SmartFilter';
import { SharedDataContext } from '@zonofi/shared';

const PrincipalHeader = ({
  linkedWorkSpaces,
  disable,
  workspaceData,
  getLedgerPartyList,
}) => {
  const theme = useTheme();
  const { fonts, fontSize } = theme;
  const route = useRoute();
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const backbutton = route?.params?.channels ?? false;
  const orderStack = ['order', 'commerceApp', 'orderApp', 'emptyOrder'];
  const ordersApp = orderStack.includes(route.name);
  const claimsApp = route.name === 'claims' || route.name === 'claimApp';
  const schemesApp = route.name === 'schemes' || route.name === 'createScheme';
  const products = route.name === 'PrincipalProducts';
  const [show, setShow] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [submitloading, setSubmitLoading] = useState(false);
  const [buttonVariant, setButtonVariant] = useState('');
  const { sharedContext, setSharedContext } = useContext(SharedDataContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchKey, setSearchKey] = useState('');
  const [text, setText] = useState(searchKey);

  useEffect(() => {
    if (sharedContext?.route?.includes('order-list')) {
      setButtonVariant('CreateOrder');
    } else if (sharedContext?.route?.includes('order-details')) {
      setButtonVariant('SubmitOrder');
    } else {
      setButtonVariant('');
    }
  }, [sharedContext]);

  useEffect(() => {
    if (route.name) {
      sharedContext &&
        setSharedContext({
          ...sharedContext,
          route: getCommerceAppScreen(route?.name),
          orderId: route?.params?.orderId ?? 0,
          orderUpdated: false,
        });
    }
  }, [route]);

  useEffect(() => {
    sharedContext &&
      products &&
      setSharedContext({
        ...sharedContext,
        productSearchKey: searchKey,
      });
  }, [searchKey, products]);

  const handleSubmitOrder = async () => {
    const orderId = sharedContext?.orderId?.toString()?.match(/\d/g)?.join('');
    setSubmitLoading(true);
    const payload = {
      workspaceId: selectedPrincipal.principalWorkspaceId,
      //bad Patch
      orderId: orderId,
      status: 'WaitingForCNF',
    };
    const res = await dispatch(changeOrderDetailsStatus(payload));
    if (res) {
      setSharedContext({
        ...sharedContext,
        orderUpdated: true,
      });
    }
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

  const getCommerceAppScreen = (screen: string) => {
    if (screen === 'commerceApp')
      return route?.params?.orderId ? '/order-details' : '/order-list';
    else if (screen === 'schemes') return '/schemes';
    else if (screen === 'emptyOrder') return '/empty-order';
    else if (screen === 'PrincipalProducts') return '/products';
  };

  const navigateToEmptyOrderAndUpdatedTheContext = () => {
    sharedContext &&
      setSharedContext({
        ...sharedContext,
        route: '/empty-order',
      });
    linkTo(`/admin/principal/emptyOrder`);
  };

  useEffect(() => {
    sharedContext &&
      setSharedContext({
        ...sharedContext,
        productFilter: appliedFilters,
      });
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
              setSearchKey('');
            }}
          />
        </View>
        <View style={styles.searchBarActionView}>
          <TouchableOpacity onPress={() => setSearchKey(text)}>
            <Text style={[styles.searchBarGo]}>GO</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          onPress={() => {
            setIsSearchActive(false);
            setSearchKey('');
          }}
        >
          <img src={SVGS.CloseIconSVG} alt="" height="20px" />
        </TouchableOpacity>
      </View>
    );
  };

  return workspaceData?.id !== '7d31d883-2c7d-4b36-9101-0d74293aa5e3' ? (
    <>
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
                    marginLeft:
                      route?.name !== 'principalLedger' ? '26%' : '10%',
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,

                      fonts.bold,
                      route.name === 'ledgerDetails'
                        ? styles.selectedTab
                        : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    Ledger
                  </Text>
                  {route.name === 'ledgerDetails' && (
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
                  {route.name === 'PrincipalProducts' && (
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
                      route?.name !== 'principalLedger' ? '26%' : '10%',
                  }}
                  onPress={() => {
                    navigateTo('ledgerDetails', '');
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,

                      fonts.bold,
                      route.name === 'ledgerDetails'
                        ? styles.selectedTab
                        : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    Ledger
                  </Text>
                  {route.name === 'ledgerDetails' && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '26%' }}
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
                  style={{ marginLeft: '26%' }}
                  onPress={() => {
                    !NewAppPrincipalIds?.includes(
                      selectedPrincipal?.principalWorkspaceId
                    )
                      ? navigateTo('commerceApp')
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
                  style={{ marginLeft: '26%' }}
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
                  style={{ marginLeft: '26%' }}
                  onPress={() => {
                    navigateTo('PrincipalProducts', '');
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,

                      fonts.bold,
                      route.name === 'PrincipalProducts'
                        ? styles.selectedTab
                        : styles.tab,
                      styles.paddingLeftTwenty,
                    ]}
                  >
                    Products
                  </Text>
                  {route.name === 'PrincipalProducts' && (
                    <View
                      style={[
                        styles.selectedTabHighlighter,
                        styles.marginLeftTwenty,
                      ]}
                    />
                  )}
                </TouchableOpacity>
                <TouchableOpacity
                  style={{ marginLeft: '26%' }}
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
        {route.name === 'PrincipalProducts' && (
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

        {ordersApp &&
          !NewAppPrincipalIds?.includes(
            selectedPrincipal?.principalWorkspaceId
          ) &&
          buttonVariant !== '' &&
          !sharedContext?.emptyOrder && (
            <TouchableOpacity
              style={{
                backgroundColor: '#5BBE84',
                width: 141,
                height: 34,
                borderRadius: 4,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                marginRight: buttonVariant === 'SubmitOrder' ? '3.7%' : '2%',
              }}
              onPress={async () => {
                buttonVariant === 'SubmitOrder'
                  ? await handleSubmitOrder()
                  : navigateToEmptyOrderAndUpdatedTheContext();
              }}
            >
              {buttonVariant === 'SubmitOrder' ? (
                submitloading ? (
                  <ActivityIndicator size={'small'} color={'#FFFFFF'} />
                ) : (
                  <Text style={[{ color: 'white', paddingLeft: 8 }]}>
                    Submit Order
                  </Text>
                )
              ) : (
                <Text style={[{ color: 'white', paddingLeft: 8 }]}>
                  Create Order
                </Text>
              )}
            </TouchableOpacity>
          )}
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
      </View>
      {route.name === 'PrincipalProducts' && <AppliedSmartFilterView />}
    </>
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
                name="chevron-back"
                color={colors.zonoWhite}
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
                getLedgerPartyList={getLedgerPartyList}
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
                marginLeft: route?.name !== 'principalLedger' ? '26%' : '10%',
              }}
              onPress={() => {
                navigateTo('ledgerDetails', '');
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,

                  fonts.bold,
                  route.name === 'ledgerDetails'
                    ? styles.selectedTab
                    : styles.tab,
                  styles.paddingLeftTwenty,
                ]}
              >
                Ledger
              </Text>
              {route.name === 'ledgerDetails' && (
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
                navigateTo('commerceApp');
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
  // inputView: {
  //   width: '30vw',
  //   borderColor: '#292933', // #34353e
  //   borderWidth: 3,
  //   borderRadius: 6,
  //   color: '#fff',
  //   fontSize: 12,
  //   paddingHorizontal: 11,
  //   paddingVertical: 11,
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   justifyContent: 'space-between',
  //   marginRight: '1vw',
  // },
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
  // searchBarView: {
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   marginRight: '19%',
  // },
  // searchBarActionView: {
  //   flexDirection: 'row',
  //   justifyContent: 'center',
  //   alignSelf: 'center',
  // },
  // searchBarGo: {
  //   color: '#a1a3b4',
  //   fontSize: 12,
  //   letterSpacing: 1.2,
  //   paddingRight: 10,
  // },
  // searchBarTouchableCancel: {
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  // searchBarCancelText: {
  //   color: '#a1a3b4',
  //   fontSize: 12,
  //   letterSpacing: 1.2,
  //   paddingRight: 10,
  // },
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
});

const mapStateToProps = ({}, props) => {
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
