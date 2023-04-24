//@ts-nocheck
import React, { useEffect, useState, useRef, useContext } from 'react';
import {
  Animated,
  TouchableOpacity,
  View,
  Text,
  Pressable,
  TextInput,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useNavigation, useRoute, useLinkTo } from '@react-navigation/native';
import { SVGS } from '../Assets';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import SmartFilter from '../SmartFilter/SmartFilter';
import LinearGradient from 'react-native-linear-gradient';
import { SalesInvoiceDateFilter } from '@zonofi/seller-components';
import Popup from 'reactjs-popup';
import {
  dispatch,
  getAppliedFilters,
  getLinkedWorkspaces,
  getSelectedPrincipalAccount,
  getWorkspace,
  ListInputItemOptions,
  StringInputItemOptions,
  updateCreateProduct,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  clearFilters,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
const SalesHeader = ({ disable = false }) => {
  const ref = useRef();
  const theme1 = useTheme();
  const { fonts, fontSize } = theme1;
  const route = useRoute();
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const backbutton = route?.params?.channels ?? false;
  const orderStack = ['order', 'orders', 'orderApp', 'emptyOrder'];
  const ordersApp = orderStack.includes(route.name);
  const products = route.name === 'products';
  const ledger = route.name === 'ledger';
  const invoices = route.name === 'invoices';
  const customers = route.name === 'customers';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const schemesApp = route.name === 'schemes' || route.name === 'createScheme';
  const [buttonVariant, setButtonVariant] = useState('');
  const [submitloading, setSubmitLoading] = useState(false);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [text, setText] = useState('');
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // const {
  //   dispatchAppliedFilters,
  //   selectCommerceRoute,
  //   dispatchSearchKey,
  //   createProduct,
  // } = useRTKStore();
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
  //     if (commerceAppParams?.route !== current?.route)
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
  // });

  // useEffect(() => {
  //   if (
  //     route.name?.includes('orders') &&
  //     commerceAppParams?.route === 'orderDetails'
  //   ) {
  //     if (commerceAppParams?.queryParams === 'PaymentAuthorized')
  //       setButtonVariant('SubmitOrder');
  //     else if (commerceAppParams?.queryParams === 'Confirmed')
  //       setButtonVariant('BillOrder');
  //     else setButtonVariant('');
  //   } else if (route.name?.includes('schemes')) {
  //     setButtonVariant('CreateScheme');
  //   } else {
  //     setButtonVariant('');
  //   }
  // }, [route, commerceAppParams]);

  // useEffect(() => {
  //   if (commerceAppParams?.route === 'schemes') {
  //     setButtonVariant('CreateScheme');
  //   } else {
  //     setButtonVariant('');
  //   }
  // }, [commerceAppParams]);

  // useEffect(() => {
  //   dispatchAppliedFilters(appliedFilters);
  // }, [appliedFilters]);

  const navigateTo = (screen, params) => {
    navigation.navigate(screen, params);
    setIsSearchActive(false);
    setText('');
    dispatch(updateSearchKey(''));
    dispatch(clearFilters());
  };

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
          inviteId: '',
          principalWorkspaceId: '',
          spaceName: '',
        })
      );
    }

    navigation.reset({
      routes: [{ name: 'Sales' }],
    });
  }, []);

  // const handleSubmitOrder = async () => {
  //   setSubmitLoading(true);
  //   const payload = {
  //     workspaceId: workspaceData?.id,
  //     //bad Patch
  //     orderId: orderId,
  //     status: buttonVariant === 'SubmitOrder' ? 'WaitingForCNF' : 'Billed',
  //   };
  //   const res = await dispatch(changeOrderDetailsStatus(payload));
  //   AlertMessage('Success', `Order ${orderId} updated successfully`, true);
  //   setSubmitLoading(false);
  // };

  const tab = (title, selected, onPress, disabled = false) => {
    return (
      <TouchableOpacity
        style={{ marginLeft: '22%' }}
        onPress={onPress}
        disabled={disabled}
      >
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            fonts.bold,
            selected ? styles.selectedTab : styles.tab,
          ]}
        >
          {title}
        </Text>
        {selected && (
          <View
            style={[styles.selectedTabHighlighter, styles.marginLeftTwenty]}
          />
        )}
      </TouchableOpacity>
    );
  };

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

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[styles.mainView, { backgroundColor: theme.header.primary }]}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '97%',
            alignItems: 'center',
          }}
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
                    name="chevron-back"
                    type="ionicon"
                    color={'#ffffff'}
                    size={32}
                    style={{ alignItems: 'center', justifyContent: 'center' }}
                  />
                </Pressable>
              )}
              {disable ? (
                <View style={[styles.tabView, { width: '50rem' }]}>
                  {tab('Customers', customers, () => {}, disable)}
                  {tab('Ledgers', ledger, () => {}, disable)}
                  {tab('Orders', ordersApp, () => {}, disable)}
                  {tab('Invoices', invoices, () => {}, disable)}
                  {tab('Products', products, () => {}, disable)}
                  {tab('Schemes', schemesApp, () => {}, disable)}
                </View>
              ) : (
                <View style={styles.tabView}>
                  {tab('Customers', customers, () => {
                    navigateTo('customers');
                  })}
                  {tab('Ledgers', ledger, () => {
                    navigateTo('ledger');
                  })}
                  {tab('Orders', ordersApp, () => {
                    navigateTo('orders');
                  })}
                  {tab('Invoices', invoices, () => {
                    navigateTo('invoices');
                  })}
                  {tab('Products', products, () => {
                    navigateTo('products');
                  })}
                  {tab('Schemes', schemesApp, () => {
                    navigateTo('schemes');
                  })}
                </View>
              )}
            </View>
          </Animated.View>
          {customers && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <SmartFilter
                listInputItemOptions={[
                  ListInputItemOptions.customers,
                  ListInputItemOptions.routes,
                  ListInputItemOptions.divisions,
                ]}
                stringInputItemOptions={[
                  StringInputItemOptions.customerCode,
                  StringInputItemOptions.mobileNumber,
                ]}
                salesPage={true}
              />
            </View>
          )}
          {products && (
            <View
              style={{
                flexDirection: 'row',
                // marginHorizontal: '3%',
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
                    salesPage={true}
                  />
                  <TouchableOpacity
                    onPress={() => dispatch(updateCreateProduct(true))}
                  >
                    <LinearGradient
                      colors={['#49CCA0', '#00AA70']}
                      start={{ x: 0, y: 0.5 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.container}
                    >
                      <Text style={styles.text}>Create</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              ) : (
                renderSearch()
              )}
            </View>
          )}
          {/* {ordersApp && buttonVariant !== '' && (
          <TouchableOpacity
            style={{
              backgroundColor: '#5BBE84',
              width: 141,
              height: 34,
              borderRadius: 4,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            }}
            onPress={async () => {
              await handleSubmitOrder();
            }}
          >
            {submitloading ? (
              <ActivityIndicator size={'small'} color={'#FFFFFF'} />
            ) : (
              <Text style={[{ color: 'white', paddingLeft: 8 }]}>
                {buttonVariant === 'SubmitOrder'
                  ? 'Submit Order'
                  : 'Bill Order'}
              </Text>
            )}
          </TouchableOpacity>
        )} */}
          {invoices && (
            <View
              style={{
                flexDirection: 'row',
                width: '25%',
                justifyContent: 'space-between',
              }}
            >
              <SmartFilter
                listInputItemOptions={[
                  ListInputItemOptions.customers,
                  ListInputItemOptions.routes,
                ]}
                stringInputItemOptions={[StringInputItemOptions.customerCode]}
              />
              <SalesInvoiceDateFilter />
            </View>
          )}
        </View>
        <Popup
          ref={ref}
          trigger={
            <View style={styles.optionsButton}>
              <Icon
                type={'entypo'}
                name={'dots-three-vertical'}
                color={'#9295A5'}
                size={18}
              />
            </View>
          }
          on={['click']}
          position={['bottom center', 'top center']}
          closeOnDocumentClick
          arrowStyle={{ color: '#34353e' }}
          closeOnEscape
        >
          <View
            style={{
              backgroundColor: '#34353e',
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                navigateTo('settings');
                ref?.current?.close();
              }}
            >
              <Text
                style={{
                  color: 'white',
                  fontSize: 14,
                  fontFamily: 'Fira Sans',
                }}
              >
                Settings
              </Text>
            </TouchableOpacity>
          </View>
        </Popup>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    width: '100%',
    height: '6vh',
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
    // backgroundColor: '#2D2F39',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '99%',
    height: '100%',
    borderRadius: 10,
    margin: 10,
  },
  text: {
    fontSize: 12,
    textAlign: 'center',
    color: '#ffffff',
    fontFamily: 'Fira Sans',
    fontWeight: '600',
  },
  container: {
    paddingVertical: 8,
    borderRadius: 6,
    marginHorizontal: 20,
    marginVertical: 10,
    height: 42,
    width: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionsButton: {
    backgroundColor: '#9295A51A',
    borderRadius: 3,
    paddingVertical: 3,
    paddingHorizontal: 3,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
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
    width: '24vw',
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

export default SalesHeader;
