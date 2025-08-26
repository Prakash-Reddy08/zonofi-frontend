import { CartButton, CustomEllipsis } from '@zonofi/seller-design-system';
import {
  Principal,
  dispatch,
  updateHeaderVisible,
  updateSelectedPrincipal,
  useCartSummaryMutation,
  useGetCustomerInvoicesMutation,
  useLazyGetDocumentsQuery,
  useOrderSchemeSummaryMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  Button,
  CUSTOMER_COMMERCE_APP_ROUTES,
  Environment,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { Hoverable } from 'react-native-web-hover';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { MiniCard } from './MiniCard';
import './style.css';
import { getConfigValue, getFormattedAmount } from '@zonofi/common';

interface Props {
  principal: Principal;
}

const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

export const PrincipalCard: React.FC<Props> = ({ principal }) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [fetchCartSummary, responseCartSummary] = useCartSummaryMutation();
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const [fetchOrderSchemeSummary, orderSchemeSummaryResponse] =
    useOrderSchemeSummaryMutation();
  const ledgerClosingBalance = useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.closingBalance ?? 0,
    [ledgerDetailsResponse],
  );
  const [isAvatarTextHover, setIsAvatarTextHover] = useState(false);

  const [getPrincipalProfile, principalProfileResponse] =
    useLazyGetDocumentsQuery();

  const ledgerStripGradientColors =
    ledgerClosingBalance === 0
      ? ['#D4D8DE00', '#B8BEC933']
      : ledgerClosingBalance < 0
        ? ['#E9FFED1A', '#43ff6433']
        : ['#FFCCD000', '#FFCCD0'];

  const miniCardList = React.useMemo(
    () => [
      {
        name: 'Order Placed',
        navigate: () => {
          navigateToPrincipalScreen('Orders');
        },
        count: orderSchemeSummaryResponse?.data?.totalOrders ?? 0,
      },

      {
        name: 'Active Schemes',
        navigate: () => {
          navigateToPrincipalScreen('Schemes');
        },
        count: orderSchemeSummaryResponse?.data?.schemeCount ?? 0,
      },
      {
        name: 'Credit Notes Issued',
        navigate: () => {
          navigateToPrincipalScreen('Ledgers');
        },
        count:
          ledgerDetailsResponse?.data?.customers?.[0]?.creaditNoteCount ?? 0,
      },
    ],
    [orderSchemeSummaryResponse, ledgerDetailsResponse],
  );

  const fetchProfile = () => {
    getPrincipalProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: principal?.principalWorkspaceId,
      workspaceId: principal?.principalWorkspaceId,
      documentType: 'customer',
    });
  };

  useEffect(() => {
    fetchCartSummary({
      sellerWorkspaceId: principal?.principalWorkspaceId ?? '',
      customerId: principal?.inviteId ?? '',
    });

    fetchLedgerDetails({
      sellerWorkspaceId: principal?.principalWorkspaceId,
      inviteId: principal?.inviteId,
      startDate: moment(defaultDateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(defaultDateRange.endDate).format('YYYY-MM-DD'),
      includeOpeningBalance: true,
      includeCredit: true,
    });

    fetchOrderSchemeSummary({
      workspaceId: principal?.principalWorkspaceId ?? '',
      customerId: principal?.inviteId,
      body: {
        sellerWorkspaceId: principal.principalWorkspaceId,
        customerWorkspaceId: principal.clientWorkspaceId,
      },
    });
    fetchProfile();
  }, []);

  const updateSelectedPrincipalData = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: principal?.spaceName,
        id: principal?.id,
        inviteId: principal?.inviteId,
        principalWorkspaceId: principal?.principalWorkspaceId,
        spaceName: principal?.spaceName,
        workspaceId: principal?.clientWorkspaceId,
      }),
    );
  };

  const navigateToPrincipalScreen = (screen: string, state: object = {}) => {
    updateSelectedPrincipalData();
    switch (screen) {
      case 'Orders':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(principal?.spaceName),
          {
            state,
          },
        );
        break;
      case 'Schemes':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Ledgers':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Products':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Returns':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Manual Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Upload Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Recommended Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      case 'Invoices':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method(
            principal?.spaceName,
          ),
          state,
        );
        break;
      default:
        break;
    }
  };

  const goToUploadOrder = () => {
    dispatch(updateHeaderVisible(false));
    navigateToPrincipalScreen('Upload Order');
  };
  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    navigateToPrincipalScreen('Manual Order');
  };

  const goToRecommendedProducts = () => {
    navigateToPrincipalScreen('Recommended Order', {
      state: { selectedTab: 1 },
    });
  };
  const allcreateOrderDropDownList = [
    {
      name: 'Search and Add Products',
      navigate: goToProductsPage,
      iconType: 'antdesign',
      iconName: 'search1',
    },
    {
      name: 'Upload File',
      navigate: goToUploadOrder,
      iconType: 'antdesign',
      iconName: 'upload',
    },
    {
      name: 'Recommended Orders',
      navigate: goToRecommendedProducts,
      iconType: 'antdesign',
      iconName: 'search1',
    },
  ];

  const createOrderDropDownList = isPharmConnect
    ? allcreateOrderDropDownList
    : allcreateOrderDropDownList.slice(0, 2);

  const loggedInUser = useGetLoggedInUserType();

  const placeOrderPopupContent = (
    <View
      style={{
        backgroundColor: theme.dropDown.background,
        borderWidth: 1,
        borderColor: colors.chineseWhite.primary,
        borderRadius: 6,
        borderStyle: 'solid',
        zIndex: 99999,
      }}
    >
      {createOrderDropDownList.map((listItem, index) => (
        <TouchableOpacity
          key={index}
          onPress={listItem.navigate}
          style={styles.popupRow}
        >
          <Icon
            type={listItem.iconType as IconType}
            name={listItem.iconName}
            color={theme.text.primary}
            size={16}
          />
          <Text
            style={{
              color: theme.text.primary,
              ...theme.fontConfig.regular,
              paddingLeft: 8,
              fontSize: 16,
            }}
          >
            {listItem.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const onCartPress = () => {
    updateSelectedPrincipalData();
  };

  const createOrderButton = () => {
    return (
      <Hoverable style={{ width: '40%', height: '100%' }}>
        {({ hovered }) => (
          <Popup
            trigger={
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 4,
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <LinearGradient
                  colors={
                    hovered
                      ? [
                          colors.zonoDigitalBlue.color,
                          colors.zonoDigitalBlue.color,
                        ]
                      : [
                          colors.lightSlateGrey.color,
                          colors.lightSlateGrey.color,
                        ]
                  }
                  start={{ x: 0, y: 0.5 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 4,
                    justifyContent: 'center',
                  }}
                >
                  <Text
                    style={[
                      {
                        fontSize: 16,
                        textAlign: 'center',
                      },
                      {
                        ...theme.fontConfig.bold,
                        color: hovered
                          ? colors.zonoWhite.color
                          : colors.slateGray.color,
                      },
                    ]}
                  >
                    Place Order
                  </Text>
                </LinearGradient>
              </div>
            }
            on="click"
          >
            {placeOrderPopupContent}
          </Popup>
        )}
      </Hoverable>
    );
  };
  return (
    <div
      style={styles.container as React.CSSProperties}
      className="principal-card"
      id="dt-tour-principal-card"
    >
      <View
        style={[
          styles.flexRow,
          styles.justifyContentBetween,
          styles.padHorizontal10,
          { height: '20%' },
        ]}
      >
        <View style={[styles.flexRow, { width: '60%' }]}>
          {!_.isEmpty(principalProfileResponse?.data) ? (
            <Image
              source={{ uri: principalProfileResponse?.data[0]?.url }}
              style={{
                width: 40,
                height: 40,
                borderRadius: 30,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          ) : (
            <Avatar title={principal?.spaceName || ''} size={40} />
          )}
          <View style={{ marginLeft: 10 }}>
            <div
              style={{ cursor: 'pointer', display: 'flex' }}
              onClick={() => navigateToPrincipalScreen('Products')}
              onMouseEnter={() => setIsAvatarTextHover(true)}
              onMouseLeave={() => setIsAvatarTextHover(false)}
            >
              <CustomEllipsis
                content={principal?.spaceName || ''}
                customTextStyle={{
                  ...theme.fontConfig.semiBold,
                  fontSize: 20,
                  textDecorationLine: isAvatarTextHover ? 'underline' : 'none',
                  width: '60%',
                }}
                maxLength={24}
              />
            </div>
            <Text
              style={[
                styles.distributorCode,
                theme.fontConfig.semiBold,
                { color: colors.gray.opacity80 },
              ]}
            >
              {ledgerDetailsResponse?.data?.customers?.[0]?.customerCode ?? ''}
            </Text>
          </View>
        </View>
        <View
          style={[styles.flexRow, { justifyContent: 'flex-end', width: '30%' }]}
        >
          {/* cart icon */}
          <CartButton
            isHeader={false}
            onPressHandle={onCartPress}
            summary={responseCartSummary.data}
            isLoading={responseCartSummary.isLoading}
          />
        </View>
      </View>
      {/* ledger strip */}
      <div style={styles.ledgerStrip}>
        <div
          style={{
            ...styles.flexRow,
            background: `transparent linear-gradient(270deg, ${ledgerStripGradientColors[0]} 0%, ${ledgerStripGradientColors[1]} 100%)`,
            flex: 1,
            paddingLeft: 20,
            paddingBlock: 10,
          }}
        >
          <Text
            numberOfLines={1}
            style={{
              ...theme.fontConfig.regular,
              color: colors.eerieBlack.teritiary,
              fontSize: 16,
            }}
          >
            {loggedInUser !== 'distributor' &&
              (ledgerClosingBalance < 0 ? 'To Receive: ' : 'To Pay: ')}
            {loggedInUser === 'distributor' &&
              (ledgerClosingBalance < 0 ? 'To Pay: ' : 'To Receive: ')}
            <Text
              style={{
                ...theme.fontConfig.semiBold,
                color:
                  ledgerClosingBalance === 0
                    ? colors.eerieBlack.color
                    : ledgerClosingBalance < 0
                      ? colors.zonoDigitalGreen.color
                      : colors.persianRed.color,
              }}
            >
              {getFormattedAmount(Math.abs(ledgerClosingBalance))}
            </Text>
          </Text>
        </div>
        <div
          onClick={() => navigateToPrincipalScreen('Ledgers')}
          style={{
            ...styles.flexRow,
            flex: 1,
            justifyContent: 'flex-end',
            background:
              'transparent linear-gradient(270deg, #34A7E81A 0%, #34A7E800 100%)',
            paddingRight: 20,
            paddingBlock: 10,
            cursor: 'pointer',
          }}
        >
          <Text style={[theme.fontConfig.regular, styles.linkText]}>
            {' '}
            View Ledger
          </Text>
          <Icon
            type={'entypo'}
            name={'chevron-thin-right'}
            size={14}
            color={colors.zonoDigitalBlue.color}
            style={{ paddingLeft: 4 }}
          />
        </div>
      </div>
      <View
        style={[
          styles.justifyContentBetween,
          styles.padding20,
          { height: '65%' },
        ]}
      >
        <View style={[styles.flexRow, { justifyContent: 'space-between' }]}>
          {miniCardList?.map((item, index) => (
            <MiniCard
              name={item.name}
              key={index}
              count={item.count}
              navigate={item.navigate}
              theme={theme}
            />
          ))}
        </View>
        {/* bottom button */}
        <View
          style={[styles.flexRow, styles.justifyContentBetween, { height: 40 }]}
        >
          <Hoverable style={{ width: '40%', height: '100%' }}>
            {({ hovered }) => (
              <Button
                onPress={() => navigateToPrincipalScreen('Invoices')}
                variant={'plain'}
                text={'View Invoices'}
                gradientColors={Object.values(theme.gradientFilter)}
                plainColor={colors.zonoWhite.color}
                outerStyle={{ height: '100%' }}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 4,
                  justifyContent: 'center',
                  borderColor: hovered
                    ? colors.zonoDigitalBlueLinearGradient.firstColor
                    : colors.lightSlateGrey.color,
                  borderWidth: 1,
                }}
                textStyle={[
                  {
                    fontSize: 16,
                    textAlign: 'center',
                    ...theme.fontConfig.bold,
                    color: hovered
                      ? colors.zonoDigitalBlueLinearGradient.firstColor
                      : colors.slateGray.color,
                  },
                ]}
              />
            )}
          </Hoverable>
          {createOrderButton()}
        </View>
      </View>
    </div>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
  },
  justifyContentBetween: {
    justifyContent: 'space-between',
  },
  alignCenter: {
    alignItems: 'center',
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
  padding20: {
    padding: 20,
  },
  container: {
    width: '100%',
    height: 300,
    marginBottom: 20,
    paddingTop: 20,
    // boxSizing: 'border-box',
  },
  ledgerStrip: {
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    height: '15%',
    backgroundColor: colors.zonoWhite.color,
  },
  ledgerNumber: {
    height: 16,
    color: colors.persianRed.color,
  },
  linkText: {
    fontSize: 14,
    color: colors.zonoDigitalBlue.color,
  },
  miniCard: {
    width: 110,
    height: 70,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderColor: '#DFE0E080',
    borderWidth: 1,
    borderRadius: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  hoverMiniCard: {
    borderColor: '#4481B480',
  },
  popupRow: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    flexDirection: 'row',
  },
  distributorCode: {
    textAlign: 'left',
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.8,
  },
});
