import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import CustomAvatar from '../CustomAvatar';
import { TouchableOpacity } from 'react-native-gesture-handler';
import moment from 'moment';
import { dispatch, updateSelectedPrincipal } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { colors, currencyFormat, fontConfig } from '@zonofi/shared';
import { Divider } from 'react-native-paper';

const PrincipalCard = ({ navigateTo, principal, summary, isLoading }) => {
  const imageChar = (name) => {
    return name.replace(/[^a-zA-Z]/g, '').substring(0, 1);
  };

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

  const renderInfo = (text: string, value: number, isAmount?: boolean) => {
    return (
      <View style={styles.infoCard}>
        <Text style={styles.infoTextBold}>
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
        <Text style={styles.infoTextLight}>{text}</Text>
      </View>
    );
  };

  const renderCard = (text: string, isActive?: boolean) => {
    let active = isActive ?? true;
    return (
      <View style={styles.card}>
        <Text
          style={[
            {
              color: active ? colors.white.color : colors.manatee.color,
            },
            styles.cardText,
          ]}
        >{`# ${text}`}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.headerContainer}
        onPress={() => {
          updateSelectedPrincipalData();
          navigateTo();
        }}
      >
        <View style={styles.rowCenter}>
          <CustomAvatar
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              marginRight: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            userName={principal?.spaceName ?? 'Unknown'}
            source={''}
            title={imageChar(principal?.spaceName ?? 'Unknown')}
          />
          <View>
            <Text style={styles.headerText}>
              {principal?.spaceName ?? 'Unknown'}
            </Text>
            <View style={styles.tagContainer}>
              <Text style={styles.tagText}>CONNECTED</Text>
            </View>
          </View>
        </View>
        <Icon
          type={'entypo'}
          name={'dots-three-vertical'}
          color={colors.manatee.color}
          size={18}
        />
      </TouchableOpacity>
      <View style={styles.infoContainer}>
        {renderInfo('Total Orders In 30 Days', summary?.totalOrders ?? 0)}
        {renderInfo(
          'Orders To Be Delivered',
          summary?.pendingDeliveryOrders ?? 0
        )}
        {renderInfo('Current Outstanding', summary?.outstandingAmt ?? 0)}
      </View>
      <View style={styles.midContainer}>
        <Divider style={styles.divider} />
        <Text style={styles.mediumTxt}>
          {`Company Credit Limit ${currencyFormat.format(1326)}`}
        </Text>
        <Divider style={styles.divider} />
      </View>
      <View style={styles.footer}>
        <View style={{ width: '32%' }}>
          {renderCard('Orders')}
          {renderCard('Promotions')}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard('Ledgers')}
          {renderCard('Tickets')}
        </View>
        <View style={{ width: '32%' }}>
          {renderCard('Products')}
          {renderCard('Claims')}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { borderRadius: 6, backgroundColor: colors.eerieBlack.color },
  headerContainer: {
    backgroundColor: colors.gunMetal.teritiary,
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
    ...fontConfig.default.semiBold,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 21,
  },
  tagContainer: {
    backgroundColor: colors.mediumAquamarine.opacity10,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginTop: 2,
    borderRadius: 4,
    width: 'fit-content',
  },
  tagText: {
    ...fontConfig.default.semiBold,
    fontSize: 12,
    color: colors.munsellGreen.color,
    letterSpacing: 1.2,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    paddingVertical: '3%',
  },
  infoCard: {
    backgroundColor: colors.gunMetal.teritiary,
    borderRadius: 4,
    padding: '2%',
    width: '30%',
  },
  infoTextBold: {
    ...fontConfig.default.medium,
    fontSize: 20,
    color: colors.white.color,
  },
  infoTextLight: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  card: {
    backgroundColor: colors.gunMetal.color,
    borderRadius: 4,
    paddingHorizontal: '2%',
    paddingVertical: '1%',
    marginVertical: '3%',
    height: '5%',
  },
  cardText: {
    ...fontConfig.default.regular,
    fontSize: 13,
  },
  midContainer: { paddingHorizontal: '5%', justifyContent: 'center' },
  divider: { backgroundColor: colors.charlestonGreen.color, height: 2 },
  mediumTxt: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
    letterSpacing: 0.12,
    textAlign: 'center',
    paddingVertical: '2%',
  },
  footer: {
    borderRadius: 5,
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.charlestonGreen.tertiary,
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
