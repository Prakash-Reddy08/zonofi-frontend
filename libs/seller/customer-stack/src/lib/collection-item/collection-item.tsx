import { colors, fontConfig, Tag, Z_SVGS } from '@zonofi/seller-design-system';
import {
  CollectionListVariants,
  getFormattedAmount,
  getFormattedDate,
  getFormattedString,
  StatusVariants,
  useAppSelector,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import CollectionItemDetails from '../collection-item-details/collection-item-details';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  shareMessage,
  titleTruncate,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  getWorkspace,
  getWorkspaceId,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import moment from 'moment';

/* eslint-disable-next-line */
export interface CollectionItemProps {
  customerCode: string;
  customerName: string;
  mobileNo: string;
  amount?: number;
  dueDate?: string;
  lastPaymentDate?: string;
  numberOfInvoices?: number;
  overdue?: boolean;
  inviteId: string;
  onPress: () => void;
  isLoading?: boolean;
  variant?: CollectionListVariants;
}

export const CollectionItem: React.FC<CollectionItemProps> = ({
  customerCode,
  customerName,
  mobileNo,
  amount,
  dueDate,
  lastPaymentDate,
  numberOfInvoices,
  overdue = false,
  inviteId,
  onPress,
  isLoading = false,
  variant,
}) => {
  const [fetch, response] = useLazyGetPaymentLinkQuery();
  const workspaceDetails = useAppSelector(getWorkspace);

  const sharePaymentLink = () => {
    fetch({
      workspaceId: workspaceDetails?.id,
      inviteId: inviteId,
    });
  };

  React.useEffect(() => {
    if (response?.isSuccess) {
      const message = `Dear ${customerName}, \n${workspaceDetails?.spaceName} has requested to pay online using ${response?.data?.linkURL}, Ignore if already paid.\nSimplify collection and Credit.`;
      shareMessage(message);
    }
  }, [response]);

  const formattedName = getFormattedString(titleTruncate(customerName, 20));
  const formattedAmount = getFormattedAmount(amount);
  const formattedDueDate = getFormattedDate(dueDate, 'short-with-year');
  const formattedNumber = numberOfInvoices ? numberOfInvoices.toString() : '-';
  const formattedLastPayDate = getFormattedDate(
    lastPaymentDate,
    'short-simple'
  );

  const collectionDetails = [
    { heading: Strings.TOTAL_AMT, value: formattedAmount },
    { heading: Strings.DUE_DATE, value: formattedDueDate },
    { heading: Strings.NO_OF_INVOICES, value: formattedNumber },
    // { heading: Strings.LAST_PAYMENT_DATE, value: formattedLastPayDate },
  ];

  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef1 = React.useRef<ShimmerRefObject>(null);
  const viewRef2 = React.useRef<ShimmerRefObject>(null);

  
  const getTagColour = () => {
    const dateDiff = moment(dueDate).diff(
      moment().format('YYYY-MM-DD'),
      'days'
    );
    return dateDiff <= -8 ? (
      <Tag variant={StatusVariants.WAITING} text="OVERDUE" />
    ) : dateDiff >= 8 ? (
      <Tag variant={StatusVariants.ERROR} text="Due" />
    ) : null;
  };


  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref3.current?.show();
        viewRef1.current?.show();
        viewRef2.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref3.current?.hide();
        viewRef1.current?.hide();
        viewRef2.current?.hide();
      }
    }, 800);
  }, [isLoading]);

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.upperSection}>
        <View>
          <ShimmerText
            ref={ref1}
            text={formattedName}
            textStyle={styles.boldText}
            shimmerStyle={styles.shimmer30}
          />
          <View style={styles.row}>
            {/* <ShimmerText
              ref={ref2}
              text={
                <Text>
                  <View style={styles.icon}>
                    <Z_SVGS.User />
                  </View>
                  {customerCode}
                </Text>
              }
              textStyle={styles.regularText}
              shimmerStyle={styles.shimmer15}
            />
            <Text style={styles.regularText}>{` | `}</Text> */}
            <ShimmerText
              ref={ref3}
              text={
                <Text>
                  <View style={styles.icon}>
                    <Z_SVGS.Phone />
                  </View>
                  {mobileNo}
                </Text>
              }
              textStyle={styles.regularText}
              shimmerStyle={styles.shimmer15}
            />
            {variant !== CollectionListVariants.OVERDUE && getTagColour()}
          </View>
        </View>
        {!_.isUndefined(amount) && (
          <ShimmerView ref={viewRef2} shimmerStyle={styles.shimmerButton}>
            <TouchableOpacity style={styles.button} onPress={sharePaymentLink}>
              {response.isFetching ? (
                <LoadingSpinner size={'small'} />
              ) : (
                <>
                  <Icon
                    name="forward"
                    type="entypo"
                    color={colors.mayaBlue.color}
                    size={18}
                  />
                  <Text style={styles.buttonText}>{Strings.PAYMENT_LINK}</Text>
                </>
              )}
            </TouchableOpacity>
          </ShimmerView>
        )}
      </View>
      <Divider style={styles.divider} />
      <View style={styles.lowerSection}>
        {collectionDetails.map((item) => {
          return (
            <CollectionItemDetails
              heading={item.heading}
              value={item.value}
              isLoading={isLoading}
            />
          );
        })}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.gunMetal.opacity50,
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
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  button: {
    backgroundColor: colors.arsenic.teritiary,
    paddingVertical: hp(0.25),
    paddingHorizontal: wp(1),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.mayaBlue.color,
    marginTop: -hvp(5),
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginVertical: hp(1),
  },
  lowerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  row: { flexDirection: 'row' },
  shimmer15: {
    width: wp(15),
    marginVertical: hp(0.5),
  },
  shimmer30: {
    width: wp(30),
    marginVertical: hp(0.5),
  },
  shimmerButton: {
    width: wp(18),
    height: hp(3),
    marginVertical: hp(0.5),
  },
  icon: { marginBottom: -hvp(20), paddingRight: wvp(1) },
});

export default CollectionItem;
