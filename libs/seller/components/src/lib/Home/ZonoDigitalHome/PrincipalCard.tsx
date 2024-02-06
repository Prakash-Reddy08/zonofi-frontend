import { CartButton } from '@zonofi/seller-design-system';
import {
  Principal,
  dispatch,
  getWorkspace,
  updateHeaderVisible,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useAppSelector,
  useCartSummaryMutation,
  useGetCustomerInvoicesMutation,
  useLazyGetDocumentsQuery,
  useOrderSchemeSummaryMutation,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  Button,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CustomSvg,
  Environment,
  Theme,
  ThemeContext,
  colors,
  getConfigValue,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
import './style.css';
import _ from 'lodash';

interface Props {
  principal: Principal;
}
interface MiniCard {
  name: string;
  key: number;
  count: number | string;
  navigate: () => void;
  theme: Theme;
}
const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

const MiniCard: React.FC<MiniCard> = ({
  name,
  key,
  count,
  navigate,
  theme,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const miniCardStyle = {
    height: 55,
    width: '25%',
    padding: 10,
    borderColor: isHovered ? '#35A7E8' : '#DFE0E080',
    background: '#FFFFFF 0% 0% no-repeat padding-box',
    boxShadow: '0px 0px 20px #0000000A',
    border: '1px solid #DFE0E080',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    cursor: 'pointer',
  };
  const getSVG = (name) => {
    switch (name) {
      case 'Order Placed':
        return SVGS.OrderPlaced;
      case 'Credit Notes Issued':
        return SVGS.CreditNote;
      case 'Active Schemes':
        return SVGS.Discount;
      default:
        return '';
    }
  };

  return (
    <div
      key={key}
      style={miniCardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={navigate}
    >
      <View style={{ width: '80%' }}>
        <Text style={{ ...theme.fontConfig.semiBold, fontSize: 14 }}>
          {count}
        </Text>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 12,
            paddingTop: 5,
            color: isHovered ? colors.steelBlue.color : colors.gray.primary,
            // textDecorationLine: isHovered ? 'underline' : 'none',
          }}
        >
          {name}
        </Text>
      </View>
      <CustomSvg
        svg={getSVG(name)}
        colors={{
          fill: isHovered ? '#F39C26' : colors.grey.color,
        }}
      />
    </div>
  );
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
    [ledgerDetailsResponse]
  );
  const [isAvatarTextHover, setIsAvatarTextHover] = useState(false);
  const [isPrincipalCardHover, setIsPrincipalCardHover] = useState(false);

  const [getPrincipalProfile, principalProfileResponse] =
    useLazyGetDocumentsQuery();

  const ledgerStripGradientColors =
    ledgerClosingBalance === 0
      ? ['#D4D8DE00', '#B8BEC933']
      : ledgerClosingBalance < 0
      ? ['#E9FFED1A', '#43ff6433']
      : ['#FFCCD000', '#FFCCD0'];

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
      })
    );

    dispatch(
      updatePrincipalWorkspaceDetails({
        spaceName: principal?.spaceName,
        id: principal?.id,
        inviteId: principal?.inviteId,
        sellerId: principal?.principalWorkspaceId,
        customerId: principal?.clientWorkspaceId,
        isCfa: false,
      })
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
          }
        );
        break;
      case 'Schemes':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Ledgers':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Products':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Returns':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Manual Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Upload Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Recommended Order':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(
            principal?.spaceName
          ),
          state
        );
        break;
      case 'Invoices':
        navigate(
          CUSTOMER_COMMERCE_APP_ROUTES.INVOICES_LIST.method(
            principal?.spaceName
          ),
          state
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

  const popupContent = (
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
      <Popup
        trigger={
          <View style={{ width: '40%' }}>
            <LinearGradient
              colors={
                isPrincipalCardHover
                  ? [colors.zonoDigitalBlue.color, colors.zonoDigitalBlue.color]
                  : [colors.lightSlateGrey.color, colors.lightSlateGrey.color]
              }
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 4,
                justifyContent: 'center',
                // @ts-ignore
                cursor: 'pointer',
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
                    color: isPrincipalCardHover
                      ? colors.zonoWhite.color
                      : colors.slateGray.color,
                  },
                ]}
              >
                Place Order
              </Text>
            </LinearGradient>
          </View>
        }
        on="click"
      >
        {popupContent}
      </Popup>
    );
  };
  return (
    <div
      style={styles.container}
      className="principal-card"
      id="dt-tour-principal-card"
      onMouseEnter={() => setIsPrincipalCardHover(true)}
      onMouseLeave={() => setIsPrincipalCardHover(false)}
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
              style={{ cursor: 'pointer' }}
              onClick={() => navigateToPrincipalScreen('Products')}
              onMouseEnter={() => setIsAvatarTextHover(true)}
              onMouseLeave={() => setIsAvatarTextHover(false)}
            >
              <Text
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: 20,
                  textDecorationLine: isAvatarTextHover ? 'underline' : 'none',
                }}
              >
                {principal?.spaceName}
              </Text>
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
            {ledgerClosingBalance < 0 ? 'To Receive' : 'To Pay'}:{' '}
          </Text>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              color:
                ledgerClosingBalance === 0
                  ? colors.eerieBlack.color
                  : ledgerClosingBalance < 0
                  ? colors.zonoDigitalGreen.color
                  : colors.persianRed.color,
              fontSize: 16,
            }}
          >
            {getFormattedAmount(Math.abs(ledgerClosingBalance))}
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
          {[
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
                ledgerDetailsResponse?.data?.customers?.[0]?.creaditNoteCount ??
                0,
            },
          ].map((item, index) => (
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
          <Button
            onPress={() => navigateToPrincipalScreen('Invoices')}
            variant={'plain'}
            text={'View Invoices'}
            gradientColors={Object.values(theme.gradientFilter)}
            plainColor={colors.zonoWhite.color}
            outerStyle={{ width: '40%' }}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: 4,
              justifyContent: 'center',
              borderColor: isPrincipalCardHover
                ? colors.zonoDigitalBlueLinearGradient.firstColor
                : colors.lightSlateGrey.color,
              borderWidth: 1,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: isPrincipalCardHover
                  ? colors.zonoDigitalBlueLinearGradient.firstColor
                  : colors.slateGray.color,
              },
            ]}
          />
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
