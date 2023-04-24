import _ from 'lodash';
import React, { useContext } from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import CustomAvatar from '../CustomAvatar';
import { TouchableOpacity } from 'react-native-gesture-handler';
import moment from 'moment';
import { dispatch, updateSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const PrincipalCard = ({ navigateTo, principal, summary, isLoading }) => {
  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const updateSelectedPrincipalData = () => {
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
  };

  const renderHeader = () => {
    return (
      <View
        style={[
          styles.header,
          { backgroundColor: theme.principalHeader.header },
        ]}
      >
        <View
          style={{
            flexDirection: 'row',
            paddingLeft: '4%',
            width: '50%',
            alignItems: 'center',
          }}
        >
          <CustomAvatar
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              marginRight: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            userName={principal?.spaceName ?? 'Unknown'}
            source={''}
            title={imageChar(principal?.spaceName ?? 'Unknown')}
          />
          <TouchableOpacity
            onPress={() => {
              updateSelectedPrincipalData();
              navigateTo();
            }}
            //@ts-ignore
            style={{ cursor: 'pointer' }}
          >
            <Text style={[styles.headerLeft, { color: theme.text.primary }]}>
              {principal?.spaceName ?? 'Unknown'}
            </Text>
            <View
              style={[
                styles.highLight,
                { backgroundColor: theme.text.primary },
              ]}
            />
          </TouchableOpacity>
        </View>
        <View style={{ paddingRight: '4%', width: '50%' }}>
          <Text style={[styles.headerRight, styles.title]}>CONNECTED</Text>
          <Text style={styles.info}>
            {summary?.creationDate
              ? moment(summary?.creationDate)?.format('DD MMM YYYY')
              : '-'}
          </Text>
        </View>
      </View>
    );
  };

  const renderInfo = (heading: string, value: string) => {
    return (
      <View>
        <Text style={[styles.headingText, { color: theme.text.primary }]}>
          {heading}
        </Text>
        <Text style={[styles.valueText, { color: theme.text.primary }]}>
          {value}
        </Text>
      </View>
    );
  };

  const renderFooter = () => {
    return (
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.linearGradient.primary,
            borderColor: theme.principalHeader.border,
          },
        ]}
      >
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#64E6BA',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Orders
          </Text>
        </View>
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#E664C4',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Ledger
          </Text>
        </View>
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#0D717C',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Products
          </Text>
        </View>
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#E85B49',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Schemes
          </Text>
        </View>
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#648FE6',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Tickets
          </Text>
        </View>
        <View
          style={[
            styles.footerItem,
            {
              backgroundColor: theme.principalHeader.header,
              borderLeftColor: '#E69464',
            },
          ]}
        >
          <Text style={[styles.footerText, { color: theme.text.primary }]}>
            Claims
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.principalHeader.foreground },
      ]}
    >
      {renderHeader()}
      <View
        style={{
          justifyContent: 'space-between',
          height: '80%',
        }}
      >
        {!isLoading ? (
          <View
            style={{
              justifyContent: 'space-between',
              height: '60%',
            }}
          >
            <View style={styles.detailsContainer}>
              <View style={styles.detailsColumn}>
                {renderInfo(
                  'TOTAL ORDERS - 30 DAYS',
                  summary?.totalOrders ?? 25
                )}
                {renderInfo(
                  'ORDERS TO BE DELIVERED',
                  summary?.pendingDeliveryOrders ?? 10
                )}
              </View>
              <View style={styles.detailsColumn}>
                {renderInfo(
                  'CURRENT OUTSTANDING',
                  `₹ ${summary?.outstandingAmt ?? 50}`
                )}
                {renderInfo('TOTAL NO.OF CLAIMS', summary?.totalClaims ?? 30)}
              </View>
            </View>
          </View>
        ) : (
          <ActivityIndicator
            color="#9295A5"
            size={'large'}
            style={{
              height: '9.25vh',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        )}
        {renderFooter()}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#1A1B23',
    borderRadius: 6,
    width: '31.5%',
    height: '50%',
    marginRight: '1.5%',
    paddingBottom: '1%',
    marginBottom: 20,
  },
  header: {
    width: '100%',
    height: '20%',
    // backgroundColor: '#2D2F39',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    alignItems: 'center',
  },
  headerLeft: {
    // color: '#FFFFFF',
    fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 16,
  },
  highLight: {
    height: 2,
    // backgroundColor: '#FFFFFF',
    marginTop: '3%',
  },
  headerRight: {
    textAlign: 'right',
    fontSize: 12,
    fontFamily: 'Fira Sans, Regular',
  },
  title: {
    letterSpacing: 1.2,
    color: '#00C17F',
    opacity: 1,
    fontWeight: 'bold',
    lineHeight: 15,
  },
  info: {
    color: '#9295A5',
    fontSize: 10,
    fontFamily: 'Fira Sans',
    lineHeight: 14,
    textAlign: 'right',
  },
  detailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
    width: '100%',
    height: '100%',
  },
  detailsColumn: {
    width: '40%',
    justifyContent: 'space-around',
    height: '100%',
  },
  headingText: {
    fontFamily: 'Fira Sans, Light',
    fontSize: 12,
    // color: '#FFFFFF',
    letterSpacing: 1.2,
    opacity: 0.7,
  },
  valueText: {
    fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    // color: '#FFFFFF',
  },
  footer: {
    width: '92%',
    minHeight: '20%',
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: '2%',
    // borderColor: '#292A31',
    paddingVertical: 9,
    paddingHorizontal: 13,
    // backgroundColor: '#21222B',
    flexWrap: 'wrap',
  },
  footerItem: {
    width: '30%',
    height: 25,
    justifyContent: 'center',
    marginBottom: 5,
    paddingLeft: 5,
    // backgroundColor: '#2D2F39',
    borderTopEndRadius: 3,
    borderBottomEndRadius: 3,
    borderLeftWidth: 2,
  },
  footerText: {
    // color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 21,
    fontFamily: 'Fira Sans',
    opacity: 1,
  },
  bannerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingVertical: '1%',
  },
  bannerText: {
    fontFamily: 'Fira Sans',
    fontSize: 10,
    color: '#FFF',
  },
  subHeaderRight: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    paddingTop: '1%',
  },
  ordersFooterContent: {
    fontFamily: 'Fira Sans, Medium',
    fontWeight: 'bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  orderFooterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: '2%',
  },
  claimsFooterContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: '5%',
    paddingVertical: '2%',
  },
  claimsFooterContent: { fontFamily: 'Fira Sans', fontSize: 12, color: '#fff' },
  valueContainer: { flexDirection: 'row', alignItems: 'baseline' },
  taxText: {
    fontFamily: 'Fira Sans',
    fontSize: 8,
    fontWeight: '100',
    color: '#fff',
  },
  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '84%',
  },
});

export default PrincipalCard;
