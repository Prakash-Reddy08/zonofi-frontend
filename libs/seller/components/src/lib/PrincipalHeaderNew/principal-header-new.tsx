import React, { useState, useContext, useEffect, useRef } from 'react';
import { TouchableOpacity, View, Text, Pressable } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
// import { useNavigation, useRoute } from '@react-navigation/native';
import _ from 'lodash';
import { Colors } from '../Invoices/colors';
// import PrincipalDropDown from './PrincipalDropdown';
import LinearGradient from 'react-native-linear-gradient';
import {
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchKey,
  updateSelectedPrincipal,
  useAppSelector,
  getWorkspace,
  getLinkedWorkspaces,
  updateChannelNavigation,
  updateSearchActive,
  updatePaginationKey,
  clearAppliedFilter,
  getPrincipalWorkspaceDetails,
  useLazyListCartQuery,
  getUserData,
  updatePrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  Environment,
  getConfigValue,
  ALL_ROUTES_VARIABLES,
  ThemeContext,
  ALL_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { CartButton } from '@zonofi/seller-design-system';
import PrincipalDropDown from '../PrincipalHeader/PrincipalDropdown';
import { useLocation, useNavigate } from 'react-router-dom';
import { customerHeaderNavigationMap } from './customer-header-navigation-map';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { principalHeaderNavigationMap } from './principal-header-navigation-map';
import Popup from 'reactjs-popup';

const PrincipalHeaderNew = ({ disable = false }) => {
  const theme1 = useTheme() as any;
  const { fonts, fontSize } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();
  //   const backbutton = route?.params?.channels ?? false;
  const orderStack = ['order', 'orders', 'orderApp', 'emptyOrder'];

  const [show, setShow] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const env = getConfigValue('ENV');

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedPrincialName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const [fetch, response] = useLazyListCartQuery();
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';

  useEffect(() => {
    fetch({
      workspaceId: principalWorkspaceDetails.sellerId,
      body: {
        customerId: principalWorkspaceDetails.inviteId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    dispatch(updateChannelNavigation(''));
  }, []);

  const NewAppPrincipalIds: string[] = getConfigValue(
    'NEW_COMMERCE_APP_PIDs'
  )?.split(',');

  const PrincipalTab = ({
    onPress,
    selected,
    disabled,
    text,
    selectedColor = theme.highlight.text,
  }) => (
    <TouchableOpacity
      style={{ marginHorizontal: 20 }}
      disabled={disabled}
      onPress={onPress}
    >
      <Text
        style={[
          {
            lineHeight: 25,
          },
          fonts.regular,
          fontSize.p1,
          fonts.bold,
          selected
            ? [
                {
                  color: selectedColor,
                  borderBottomWidth: 2,
                  borderBottomColor: '#F39C26',
                },
              ]
            : styles.tab,
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );

  const clearAllFilters = () => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updatePaginationKey(20));
    dispatch(clearAppliedFilter());
  };

  const navigationMap =
    useGetLoggedInUserType() === 'distributor'
      ? customerHeaderNavigationMap
      : principalHeaderNavigationMap;
  const loggedInUserType = useGetLoggedInUserType();
  const ref = useRef();
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
      style={{ zIndex: 999 }}
    >
      <View
        style={[
          {
            flexDirection: 'row',
            borderRadius: 4,
            margin: 8,
            padding: 8,
            paddingVertical: 12,
            alignItems: 'center',
            justifyContent: 'space-between',
          },
          { backgroundColor: theme.header.primary },
        ]}
      >
        <View style={[{ flexDirection: 'row', marginRight: 20 }]}>
          {/* {backbutton && (
            <Pressable
            //   onPress={() => navigation.goBack()}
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
          )} */}
          {/* {route.name !== 'principalLedger' && ( */}
          {useGetLoggedInUserType() === 'distributor' && (
            <View style={{ marginRight: 12, zIndex: 999 }}>
              <PrincipalDropDown
                selectedLinkedWorkSpace={selectedPrincipal}
                linkedWorkSpaces={linkedWorkSpaces ?? []}
                show={show}
                setShow={setShow}
                disable={disable}
              />
            </View>
          )}
          {/* )} */}
          <View style={styles.tabView}>
            {Object.keys(navigationMap).map((item) => {
              const mapValue = navigationMap[item];
              const { customerPath, text, disabled } = mapValue;
              let path = '';
              if (loggedInUserType === 'distributor') {
                path =
                  ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(
                    selectedPrincipal.spaceName
                  ) + customerPath;
              } else {
                path = customerPath;
              }
              const isSelected = location.pathname === path;
              return (
                <PrincipalTab
                  onPress={() => {
                    console.log('im trying to navigate', path);
                    navigate(path);
                  }}
                  selected={isSelected}
                  text={text}
                  disabled={disabled}
                />
              );
            })}
          </View>
        </View>
        {useGetLoggedInUserType() === 'distributor' && (
          <CartButton
            navigateToUploadOrderFilePath={() =>
              navigate(
                ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincialName) +
                  ALL_ROUTES.UPLOAD_ORDER
              )
            }
            navigateToSearchAndOrderPath={() =>
              navigate(
                ALL_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(selectedPrincialName) +
                  ALL_ROUTES.MANUAL_ORDER
              )
            }
            summary={response?.data?.summary}
            isLoading={response?.isFetching}
          />
        )}

        {useGetLoggedInUserType() === 'principal' && (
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
            arrowStyle={{ color: theme.highlight.secondary }}
            closeOnEscape
          >
            <View
              style={{
                backgroundColor: theme.highlight.secondary,
                paddingHorizontal: 20,
                paddingVertical: 10,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS);
                  //@ts-ignore
                  ref.current && ref?.current?.close();
                }}
              >
                <Text
                  style={{
                    color: theme.text.primary,
                    fontSize: 14,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  Settings
                </Text>
              </TouchableOpacity>
            </View>
          </Popup>
        )}
      </View>
    </LinearGradient>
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
    // marginLeft: '15rem',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    // paddingBottom: 6,
  },
  selectedTab: {
    // color: '#E85B49',
    // color: '#909195',
    // textTransform: 'capitalize',
    // paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#F39C26',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    // backgroundColor: '#2D2F39',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    // height: '7vh',
    // // borderRadius: 10,
    borderRadius: 4,
    margin: 8,
    // width: '99%',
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

export default PrincipalHeaderNew;
