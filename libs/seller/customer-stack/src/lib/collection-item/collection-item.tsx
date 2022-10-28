import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import {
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
  isLoading?: boolean;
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
  isLoading = false,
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

  const formattedName = getFormattedString(
    showOverdue && overdue
      ? titleTruncate(customerName, 15)
      : titleTruncate(customerName, 20)
  );
  const formattedAmount = getFormattedAmount(amount);
  const formattedDate = getFormattedDate(date, 'short-simple');
  const formattedNumber = numberOfInvoices ? numberOfInvoices.toString() : '-';

  const collectionDetails = [
    { heading: Strings.TOTAL_AMT, value: formattedAmount },
    { heading: Strings.DUE_DATE, value: formattedDate },
    { heading: Strings.NO_OF_INVOICES, value: formattedNumber },
  ];

  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef1 = React.useRef<ShimmerRefObject>(null);
  const viewRef2 = React.useRef<ShimmerRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        viewRef1.current?.show();
        viewRef2.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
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
            text={customerCode}
            textStyle={styles.regularText}
            shimmerStyle={styles.shimmer15}
          />
          <View style={styles.row}>
            <ShimmerText
              ref={ref2}
              text={formattedName}
              textStyle={styles.boldText}
              shimmerStyle={styles.shimmer30}
            />
            {showOverdue && overdue && (
              <ShimmerView ref={viewRef1} shimmerStyle={styles.shimmer15}>
                <Tag variant={StatusVariants.ERROR} text="OVERDUE" />
              </ShimmerView>
            )}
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
    paddingLeft: wp(1),
    paddingRight: wp(5),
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
});

export default CollectionItem;
