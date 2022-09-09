import { fontConfig, SVGS } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  getConfigValue,
  getCurrentFinancialYearDates,
  shareFile,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { getSelectedCustomerInfo, getTeamMember } from '@zonofi/store';
import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator, Menu } from 'react-native-paper';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { Share as ss } from 'react-native';

/* eslint-disable-next-line */
export interface ShareOptionsProps {}

export const ShareOptions: React.FC<ShareOptionsProps> = () => {
  const [loadingLedger, setLoadingLedger] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const customerInfo = useAppSelector(getSelectedCustomerInfo);
  const teamMember = useAppSelector(getTeamMember);

  const onShare = () => {
    setLoadingLedger(true);
    shareFile(
      `${customerInfo?.companyName?.trim()}_ledger`,
      `invoiceservice/partyaccountbook/list/download?sellerWorkspaceId=${
        teamMember?.senderWorkspace?.id
      }&inviteId=${customerInfo?.inviteId}&startDate=${
        getCurrentFinancialYearDates()?.thisFiscalStart
      }&endDate=${getCurrentFinancialYearDates()?.thisFiscalEnd}`,
      setLoadingLedger
    );
  };

  const shareMessage = (message: string) => {
    setLoadingPayment(true);
    try {
      ss.share({
        message: message,
      });
      setLoadingPayment(false);
    } catch (error) {
      alert(error);
    }
  };

  const paymentUrl = `Dear ${customerInfo?.companyName},\n${
    teamMember?.senderWorkspace?.spaceName
  } has requested to pay online using ${getConfigValue(
    'RETAILER_APP_BASE_URL'
  )}invite/${
    customerInfo?.inviteId
  }, Ignore if already paid.\n\nSimplify collection and Credit.`;

  const [showOptions, setShowOptions] = useState(false);

  return (
    <Menu
      anchor={
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => setShowOptions(true)}
        >
          <Icon
            name={'share'}
            type={'entypo'}
            color={colors.white.color}
            size={18}
          />
        </TouchableOpacity>
      }
      visible={showOptions}
      onDismiss={() => setShowOptions(false)}
      style={styles.container}
      contentStyle={{ backgroundColor: colors.charlestonGrey.color }}
    >
      <Menu.Item
        title={
          <View style={styles.option}>
            <View style={styles.icon}>
              {loadingPayment ? (
                <ActivityIndicator size={7} color={colors.manatee.colors} />
              ) : (
                <SVGS.SharePayment />
              )}
            </View>
            <Text style={styles.text}>{Strings.PAYMENT_LINK}</Text>
          </View>
        }
        onPress={() => shareMessage(paymentUrl)}
        disabled={loadingPayment}
        contentStyle={{ padding: 0 }}
      />
      <Menu.Item
        title={
          <View style={styles.option}>
            <View style={styles.icon}>
              {loadingLedger ? (
                <ActivityIndicator size={7} color={colors.manatee.colors} />
              ) : (
                <SVGS.ShareLedger />
              )}
            </View>
            <Text style={styles.text}>{Strings.LEDGER}</Text>
          </View>
        }
        onPress={() => onShare()}
        disabled={loadingLedger}
      />
    </Menu>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 6,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.arsenic.color,
    borderRadius: 2,
    padding: wp(1),
    marginRight: wp(1),
  },
  text: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 12,
    lineHeight: 16,
  },
  iconContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});

export default ShareOptions;
