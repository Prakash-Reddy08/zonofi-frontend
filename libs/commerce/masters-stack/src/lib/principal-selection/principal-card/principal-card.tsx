import React, { useContext, useState } from 'react';

import { StyleSheet, Text, View, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import {
  dispatch,
  updateSelectedPrincipal,
  Principal,
  CustomerSummaryResponse,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  Avatar,
  ALL_ROUTES,
  ALL_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { colors, currencyFormat } from '@zonofi/shared';
import { Divider } from 'react-native-paper';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';

interface principalCardProps {
  navigateTo: (customerName: any) => void;
  principal: Principal;
  summary: CustomerSummaryResponse | undefined;
  isLoading?: boolean;
  navigate?: (path: string) => void;
}

export const PrincipalCard = (props: principalCardProps) => {
  const { navigateTo, principal, summary, navigate } = props;
  const [prinicalUpdating, setPrincipalUpdating] = useState(false);
  const connectedPod = useGetConnectedPOD();

  const imageChar = (name: string) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const updateSelectedPrincipalData = () => {
    setPrincipalUpdating(true);
    dispatch(
      updateSelectedPrincipal({
        customerName: principal.spaceName,
        id: principal.id,
        inviteId: principal.inviteId,
        principalWorkspaceId: principal.principalWorkspaceId,
        spaceName: principal.spaceName,
        workspaceId: principal?.clientWorkspaceId,
      })
    );
    navigateTo(principal.spaceName);
  };

  const renderInfo = (
    text: string,
    value: number,
    isAmount?: boolean,
    color?: string
  ) => {
    return (
      <View
        style={[
          styles.infoCard,
          {
            backgroundColor: theme.principalSelection.foreground,
            marginBottom: 2,
            marginHorizontal: 5,
          },
        ]}
      >
        <Text
          style={[
            styles.infoTextLight,
            { fontFamily: theme.fontConfig.bold.fontFamily },
          ]}
        >
          {text}
        </Text>
        <Text
          style={[
            {
              color: color,
              fontWeight: '600',
              fontSize: 19,
            },
          ]}
        >
          {/* <sup>{text === 'Current Outstanding' ? '₹' : ''}</sup> */}
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
      </View>
    );
  };

  const navigateToPrincipalScreen = (screen: string, principalName: string) => {
    updateSelectedPrincipalData();
    switch (screen) {
      case 'Orders':
        navigate &&
          navigate(
            connectedPod.pod === 'pharmConnect'
              ? CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_LIST.method(principalName)
              : ALL_ROUTES.ORDER_LIST.method(principalName)
          );
        break;
      case 'Schemes':
        //  navigate && navigate(PHARM)
        navigate &&
          navigate(
            CUSTOMER_COMMERCE_APP_ROUTES.SCHEMES_LIST.method(principalName)
          );
        break;
      case 'Ledgers':
        navigate &&
          navigate(
            CUSTOMER_COMMERCE_APP_ROUTES.LEDGERS_LIST.method(principalName)
          );
        break;
      case 'Products':
        navigate &&
          navigate(
            CUSTOMER_COMMERCE_APP_ROUTES.PRODUCTS_LIST.method(principalName)
          );
        break;
      case 'Claims':
        navigate && navigate(ALL_ROUTES.CLAIMS_LIST.method(principalName));
        break;
      case 'Returns':
        navigate &&
          navigate(
            CUSTOMER_COMMERCE_APP_ROUTES.RETURNS_LIST.method(principalName)
          );
        break;
      case 'Invoices':
        navigate &&
        navigate(
          connectedPod.pod === 'pharmConnect'
            ? ALL_ROUTES.INVOICES_LIST_COMMERCE.method(principalName)
            : ALL_ROUTES.INVOICE_LIST_COMMERCE.method(principalName)
        );
        break;
      default:
        break;
    }
  };

  const renderCard = (
    screen: string,
    isActive?: boolean,
    prinicpalName?: string
  ) => {
    return (
      <TouchableOpacity
        onPress={() => navigateToPrincipalScreen(screen, prinicpalName ?? '')}
        style={[
          styles.card,
          { backgroundColor: theme.principalSelection.foreground },
        ]}
      >
        <Text
          style={[
            {
              color: theme.enableEdit
                ? isActive
                  ? 'rgb(52, 183, 241)'
                  : colors.manatee.color
                : isActive
                ? theme.secondary
                : colors.manatee.color,
              fontFamily: theme.fontConfig.bold.fontFamily,
              textDecorationLine: 'underline',
              textDecorationColor: theme.enableEdit
                ? isActive
                  ? 'rgb(52, 183, 241)'
                  : colors.manatee.color
                : isActive
                ? theme.secondary
                : colors.manatee.color,
            },
            styles.cardText,
          ]}
        >{`# ${screen}`}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: theme.principalSelection.background,
          borderColor: theme.principalSelection.border,
        },
      ]}
    >
      <View
        style={[
          styles.headerContainer,
          {
            backgroundColor: theme.enableEdit
              ? theme.linearGradient.primary
              : theme.principalSelection.header,
            borderBottomColor: theme.principalSelection.border,
            borderBottomWidth: 1,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.rowCenter}
          onPress={async () => {
            updateSelectedPrincipalData();
          }}
        >
          <View style={{ marginRight: 8 }}>
            {principal?.profilePic?.length > 0 ? (
              <Image
                source={{ uri: principal?.profilePic }}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 30,
                  marginRight: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            ) : (
              <Avatar
                title={imageChar(principal?.spaceName ?? 'NA')}
                size={40}
              />
            )}
          </View>
          <View>
            <Text
              style={[
                styles.headerText,
                {
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {principal?.spaceName ?? 'Unknown'}
            </Text>
            <Text
              style={[
                styles.tagText,
                {
                  color: theme.enableEdit
                    ? theme.principalSelection.text
                    : '#808285',
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {summary?.code ?? '-'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.infoContainer}>
        {renderInfo(
          'Total Orders In 30 Days',
          summary?.totalOrders ?? 0,
          false,
          (summary?.totalOrders ?? 0) > 0
            ? theme.principalCard.success
            : theme.principalCard.default
        )}
        {renderInfo(
          'Orders To Be Delivered',
          summary?.pendingDeliveryOrders ?? 0,
          false,
          theme.principalCard.default
        )}
        {/* {renderInfo('Current Outstanding', summary?.outstandingAmt ?? 0)} */}
      </View>
      <View style={styles.midContainer}>
        <Divider
          style={[
            styles.divider,
            { backgroundColor: theme.principalSelection.divider },
          ]}
        />
        <Text
          style={[
            styles.mediumTxt,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.bold.fontFamily,
            },
          ]}
        >
          <Text>
            Current Outstanding{' '}
            <Text
              style={{
                color:
                  summary?.outstandingAmt ?? 0
                    ? theme.principalCard.danger
                    : theme.principalCard.default,
              }}
            >
              {currencyFormat.format(summary?.outstandingAmt ?? 0)}
            </Text>
          </Text>
        </Text>
        <Divider
          style={[
            styles.divider,
            { backgroundColor: theme.principalSelection.divider },
          ]}
        />
      </View>
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.principalSelection.footer,
            borderColor: theme.principalSelection.border,
          },
        ]}
      >
        <View style={{ width: '32%' }}>
          {renderCard('Orders', true, principal.spaceName)}
          {renderCard('Ledgers', true, principal.spaceName)}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard('Products', true, principal.spaceName)}
          {renderCard('Schemes', true, principal.spaceName)}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard(
            connectedPod.pod === 'pharmConnect' ? 'Returns' : 'Claims',
            true,
            principal.spaceName
          )}
          {renderCard('Invoices', true, principal.spaceName)}
        </View>
      </View>
    </TouchableOpacity>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    borderRadius: 6,
    borderWidth: 1,
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  headerContainer: {
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    paddingHorizontal: '2%',
    paddingVertical: '3%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  headerText: {
    fontSize: 18,
    lineHeight: 21,
    textDecorationLine: 'underline',
    cursor: 'pointer',
  },
  tagContainer: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 2,
    borderRadius: 4,
    width: 'fit-content',
  },
  tagText: {
    fontSize: 12,
    letterSpacing: 1.2,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: '5%',
    paddingVertical: '3%',
  },
  infoCard: {
    borderRadius: 4,
    padding: '2%',
    width: '48%',
  },
  infoTextBold: {
    fontSize: 20,
  },
  infoTextLight: {
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  card: {
    borderRadius: 4,
    paddingHorizontal: '2%',
    paddingVertical: '1%',
    marginVertical: '3%',
    height: '5%',
    cursor: 'pointer',
  },
  cardText: {
    fontSize: 13,
  },
  midContainer: { paddingHorizontal: '5%', justifyContent: 'center' },
  divider: {
    height: 2,
  },
  mediumTxt: {
    fontSize: 12,
    letterSpacing: 0.12,
    textAlign: 'center',
    paddingVertical: '2%',
  },
  footer: {
    borderRadius: 5,
    borderWidth: 1,
    marginHorizontal: '5%',
    marginVertical: '3%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
});

export default PrincipalCard;
