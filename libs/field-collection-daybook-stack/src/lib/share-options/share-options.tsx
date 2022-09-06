import { fontConfig, SVGS } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  shareCsvFile,
  shareFile,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import { getSelectedCustomerInfo, getTeamMember } from '@zonofi/store';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator, Menu } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ShareOptionsProps {}

export const ShareOptions: React.FC<ShareOptionsProps> = () => {
  const [loadingLedger, setLoadingLedger] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const customerInfo = useAppSelector(getSelectedCustomerInfo);
  const teamMember = useAppSelector(getTeamMember);

  const [financialYearDates, setFinancialYearDates] = useState({
    thisFiscalStart: '',
    thisFiscalEnd: '',
  });

  const getCurrentFinancialYearDates = () => {
    let thisFiscalStart: string, thisFiscalEnd: string;
    if (moment().quarter() >= 2) {
      thisFiscalStart = moment()
        .month('April')
        .startOf('month')
        .format('YYYY-MM-DD');
      thisFiscalEnd = moment()
        .add(1, 'year')
        .month('March')
        .endOf('month')
        .format('YYYY-MM-DD');
    } else {
      thisFiscalStart = moment()
        .subtract(1, 'year')
        .month('April')
        .startOf('month')
        .format('YYYY-MM-DD');
      thisFiscalEnd = moment()
        .month('March')
        .endOf('month')
        .format('YYYY-MM-DD');
    }
    return {
      thisFiscalStart,
      thisFiscalEnd,
    };
  };

  useEffect(() => {
    setFinancialYearDates(getCurrentFinancialYearDates());
  }, []);

  const onShare = () => {
    setLoadingLedger(true);
    shareFile(
      `${customerInfo?.companyName?.trim()}_ledger`,
      `invoiceservice/partyaccountbook/list/download?sellerWorkspaceId=${teamMember?.senderWorkspace?.id}&inviteId=${customerInfo?.inviteId}&startDate=${financialYearDates?.thisFiscalStart}&endDate=${financialYearDates?.thisFiscalEnd}`,
      setLoadingLedger
    );
  };

  const shareCSV = () => {
    setLoadingPayment(true);
    shareCsvFile(
      `${customerInfo?.companyName?.trim()}_payment`,
      `https://integration.zonoapp.com/stage/reports/daybook/due-by-route/download?workspaceId=${teamMember?.senderWorkspace?.id}&format=CSV`,
      setLoadingPayment
    );
  };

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
        onPress={() => shareCSV()}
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
