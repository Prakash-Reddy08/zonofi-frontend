import { CartButton } from '@zonofi/seller-design-system';
import {
  ConfigModule,
  CreditLimitStrategy,
  Principal,
  dispatch,
  updateHeaderVisible,
  updatePrincipalWorkspaceDetails,
  updateSelectedPrincipal,
  useCartSummaryMutation,
  useGetCustomerInvoicesMutation,
  useGetCustomerLedgerMutation,
  useLazyGetConfigDetailsQuery,
  useOrderSchemeSummaryMutation,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  Button,
  CUSTOMER_COMMERCE_APP_ROUTES,
  CustomSvg,
  Theme,
  ThemeContext,
  colors,
  getConfigValue,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';
import Popup from 'reactjs-popup';
import { SVGS } from '../../Assets';
interface Props {
  principal: Principal;
  selected?: number;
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
    borderColor: isHovered ? '#4481B480' : '#DFE0E080',
    background: '#FFFFFF 0% 0% no-repeat padding-box',
    boxShadow: '0px 0px 6px #00000014',
    border: '1px solid #DFE0E080',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    cursor: 'pointer',
  };
  const miniCardStyle2 = {
    height: 75,
    width: '25%',
    padding: 0,
    borderColor: isHovered ? '#4481B480' : '#DFE0E080',
    background: '#FFFFFF 0% 0% no-repeat padding-box',
    boxShadow: '0px 0px 6px #00000014',
    border: '1px solid #DFE0E080',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    cursor: 'pointer',
  };
  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';
  const isReturnCard = name === 'Credit Notes Issued' && isProdEnv;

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
  if (isReturnCard)
    return (
      <div
        key={key}
        style={{ ...miniCardStyle2, flexDirection: 'column' }}
        // onMouseEnter={handleMouseEnter}
        // onMouseLeave={handleMouseLeave}
        // onClick={navigate}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            height: '100%',
            padding: 10,
          }}
        >
          <Text
            numberOfLines={2}
            style={{
              fontSize: 12,
              paddingTop: 5,
              color: isHovered ? colors.steelBlue.color : colors.gray.primary,
              textDecorationLine: isHovered ? 'underline' : 'none',
            }}
          >
            {name}
          </Text>
          <CustomSvg
            svg={getSVG(name)}
            colors={{
              fill: isHovered ? '#F39C26' : colors.grey.color,
            }}
          />{' '}
        </div>

        <div
          style={{
            borderRadius: 4,
            textAlign: 'center',
            backgroundColor: '#F9E9D4',
            display: 'inline-block',
            ...{
              fontSize: 10,
              ...theme.fontConfig.bold,
              color: '#A37151',
            },
          }}
        >
          COMING SOON
        </div>
      </div>
    );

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
            textDecorationLine: isHovered ? 'underline' : 'none',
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

export const PrincipalCard: React.FC<Props> = ({ principal, selected }) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';
  const [fetchCartSummary, responseCartSummary] = useCartSummaryMutation();
  const [fetchLedgerDetails, ledgerDetailsResponse] =
    useGetCustomerInvoicesMutation();
  const [fetch, response] = useGetCustomerLedgerMutation();
  const [fetchOrderSchemeSummary, orderSchemeSummaryResponse] =
    useOrderSchemeSummaryMutation();
  const [getConfigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();

  const showCreditLimit =
    configDetailsRes?.data?.config?.displayCreditLimitStrategy ===
    CreditLimitStrategy.OVER_ALL_CREDIT_LIMIT;

  const ledgerClosingBalance = useMemo(
    () => ledgerDetailsResponse.data?.customers?.[0]?.closingBalance ?? 0,
    [ledgerDetailsResponse]
  );

  const creditLimit = useMemo(() => response.data?.creditLimit, [response]);

  useEffect(() => {
    const payloadData = {
      sellerWorkspaceId: principal?.principalWorkspaceId ?? '',
      inviteId: principal?.inviteId ?? '',
      startDate: moment(
        new Date(moment().subtract(30, 'days').format('YYYY-MM-DD'))
      ).format('YYYY-MM-DD'),
      endDate: moment(new Date(moment().format('YYYY-MM-DD'))).format(
        'YYYY-MM-DD'
      ),
      searchKey: '',
    };
    fetch(payloadData);
  }, [showCreditLimit]);

  const [isPrincipalHover, setIsPrincipalHover] = useState(false);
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
  }, []);

  useEffect(() => {
    getConfigDetails({
      workspaceId: principal?.principalWorkspaceId,
      module: ConfigModule.CREDIT_LIMIT,
      rollback: false,
    });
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
        type: 'P',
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
  const createOrderDropDownList = [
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
  const screenWidth = window.innerWidth;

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
              colors={Object.values(theme.gradientFilter)}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 4,
                justifyContent: 'center',
                borderColor: '#4481B433',
                borderWidth: 1,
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
                    color: colors.zonoWhite.color,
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
  const windowWidth = useWindowDimensions().width;

  return (
    <View
      style={[
        styles.container,
        { marginRight: selected === 2 ? (windowWidth <= 1374 ? 20 : 0) : 20 },
      ]}
      nativeID="dt-tour-principal-card"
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
          {principal?.profilePic?.length > 0 ? (
            <Image
              source={{ uri: principal?.profilePic }}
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
              onMouseEnter={() => setIsPrincipalHover(true)}
              onMouseLeave={() => setIsPrincipalHover(false)}
            >
              <Text
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: 20,
                  textDecorationLine: isPrincipalHover ? 'underline' : 'none',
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
      <View
        style={[
          styles.ledgerStrip,
          { justifyContent: isProdEnv ? 'center' : 'space-between' },
        ]}
      >
        {!isProdEnv && (
          <View style={styles.flexRow}>
            <Text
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
                color: colors.persianRed.color,
                fontSize: 16,
              }}
            >
              {getFormattedAmount(Math.abs(ledgerClosingBalance))}
            </Text>
          </View>
        )}
        <TouchableOpacity onPress={() => navigateToPrincipalScreen('Ledgers')}>
          <Text style={styles.linkText}> View Ledger</Text>
        </TouchableOpacity>
        {showCreditLimit && (
          <View style={[styles.flexRow, { marginLeft: 10 }]}>
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: colors.eerieBlack.teritiary,
                fontSize: 16,
                marginRight: 2,
              }}
            >
              Credit Limit:
            </Text>
            <Text
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
                fontSize: 16,
              }}
            >
              {getFormattedAmount(creditLimit)}
            </Text>
          </View>
        )}
      </View>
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
              borderColor: '#4481B433',
              borderWidth: 1,
            }}
            textStyle={[
              {
                fontSize: 16,
                textAlign: 'center',
              },
              {
                ...theme.fontConfig.bold,
                color: colors.steelBlue.color,
              },
            ]}
          />
          {createOrderButton()}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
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
    width: '32%',
    minWidth: 390,
    height: 300,
    marginRight: 20,
    marginBottom: 20,
    paddingTop: 20,
    backgroundColor: colors.zonoWhite.color,
    borderWidth: 1,
    borderColor: '#C9CCD6CC',
    borderRadius: 8,
  },
  ledgerStrip: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    height: '15%',
    backgroundColor: colors.lightGoldenrodYellow.color,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#C9CCD6CC',
  },
  ledgerNumber: {
    height: 16,
    color: colors.persianRed.color,
  },
  linkText: {
    fontSize: 14,
    textDecorationLine: 'underline',
    color: colors.steelBlue.color,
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
