import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import {
  StatusVariants,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { value } from 'react-native-extended-stylesheet';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CollectionItemDetails from '../collection-item-details/collection-item-details';
import { shareMessage } from '@zonofi/shared';
import {
  getWorkspaceId,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CollectionItemProps {
  customerCode: string;
  customerName: string;
  amount?: number;
  date?: string;
  numberOfInvoices?: number;
  overdue?: boolean;
  showOverdue?: boolean;
  inviteId: string;
  onPress: () => void;
}

export const CollectionItem: React.FC<CollectionItemProps> = ({
  customerCode,
  customerName,
  amount,
  date,
  numberOfInvoices,
  overdue = false,
  showOverdue = true,
  inviteId,
  onPress,
}) => {
  const [fetch, response] = useLazyGetPaymentLinkQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const sharePaymentLink = () => {
    fetch({
      workspaceId: workspaceId,
      inviteId: inviteId,
    });
  };

  React.useEffect(() => {
    if (response?.isSuccess) {
      shareMessage(response?.data?.linkURL);
    }
  }, [response]);

  const formattedName =
    showOverdue && overdue && customerName.length > 20
      ? `${customerName.slice(0, 19)}..`
      : customerName;
  const formattedAmount = amount
    ? Strings.AMOUNT_RUPPES.replace('X', amount.toLocaleString())
    : '-';
  const formattedDate = date
    ? moment(date).format(Strings.DATE_FORMAT_SHORT)
    : '-';
  const formattedNumber = numberOfInvoices ? numberOfInvoices.toString() : '-';

  const collectionDetails = [
    { heading: Strings.TOTAL_AMT, value: formattedAmount },
    { heading: Strings.DUE_DATE, value: formattedDate },
    { heading: Strings.NO_OF_INVOICES, value: formattedNumber },
  ];

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.upperSection}>
        <View>
          <Text style={styles.regularText}>{customerCode}</Text>
          <View style={styles.row}>
            <Text style={styles.boldText}>{formattedName}</Text>
            {showOverdue && overdue && (
              <Tag variant={StatusVariants.ERROR} text="OVERDUE" />
            )}
          </View>
        </View>
        {!_.isUndefined(amount) && (
          //need To add loader for share Button after click
          <TouchableOpacity style={styles.button} onPress={sharePaymentLink}>
            <Icon
              name="forward"
              type="entypo"
              color={colors.mayaBlue.color}
              size={22}
            />
            <Text style={styles.buttonText}>{Strings.PAYMENT_LINK}</Text>
          </TouchableOpacity>
        )}
      </View>
      <Divider style={styles.divider} />
      <View style={styles.lowerSection}>
        {collectionDetails.map((item) => {
          return (
            <CollectionItemDetails heading={item.heading} value={item.value} />
          );
        })}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    paddingTop: hp(1),
    paddingBottom: hp(2),
    marginVertical: hp(0.5),
  },
  upperSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: wp(4),
    paddingRight: wp(2),
  },
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.metallicSilver.color,
    letterSpacing: 1.2,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 14,
    color: colors.white.color,
  },
  button: {
    backgroundColor: colors.arsenic.teritiary,
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.mayaBlue.color,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hp(1),
  },
  lowerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingLeft: wp(1),
    paddingRight: wp(5),
  },
  row: { flexDirection: 'row' },
});

export default CollectionItem;
