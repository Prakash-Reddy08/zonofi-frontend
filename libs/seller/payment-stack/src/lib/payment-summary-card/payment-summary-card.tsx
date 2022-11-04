import { fontConfig, colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvoiceItemData,
  getDateFilters,
  getWorkspaceId,
  SelectedDateFilterType,
  useLazyGetPaymentDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount, useAppSelector } from '@zonofi/seller-utilities';
interface PaymentSummaryCardProps {
  primaryContentLoading?: boolean;
  primaryContentColor?: string;
  secondaryContentLoading?: boolean;
  teritiaryContentLoading?: boolean;
  teritiaryContentColor?: string;
  secondaryContentColor?: string;
}
export const PaymentSummaryCard: React.FC<PaymentSummaryCardProps> = ({
  primaryContentLoading = false,
  primaryContentColor = colors.mediumAquamarine.color,
  secondaryContentLoading = false,
  teritiaryContentLoading = false,
  secondaryContentColor = colors.white.color,
  teritiaryContentColor = colors.venetianRed.color,
}) => {
  const [request, response] = useLazyGetPaymentDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const dateFilterDates =
    useAppSelector(getDateFilters)[SelectedDateFilterType.PAYMENT];

  useEffect(() => {
    request({
      pageNo: 1,
      pageSize: 20,
      sellerWorkspaceId: workspaceId,
      includeSettlement: true,
      inviteIds: customerItem?.inviteId,
      startDate: dateFilterDates.startDate,
      endDate: dateFilterDates.endDate,
    });
  }, [request, dateFilterDates]);

  const primaryContentRef = React.useRef<ShimmerTextRefObject>(null);
  const secondaryContentRef = React.useRef<ShimmerTextRefObject>(null);
  const teritiaryContentRef = React.useRef<ShimmerTextRefObject>(null);
  React.useEffect(() => {
    setTimeout(() => {
      if (!primaryContentLoading) {
        primaryContentRef.current?.show();
      } else {
        primaryContentRef.current?.hide();
      }

      if (!secondaryContentLoading) {
        secondaryContentRef.current?.show();
      } else {
        secondaryContentRef.current?.hide();
      }
      if (!teritiaryContentLoading) {
        teritiaryContentRef.current?.show();
      } else {
        teritiaryContentRef.current?.hide();
      }
    }, 800);
  }, [primaryContentLoading, secondaryContentLoading, teritiaryContentLoading]);
  return (
    <View style={styles.container}>
      <View style={styles.paddingV}>
        <Text style={styles.header}>{Strings.TOT_SUCCESSFUL_PAYMENT}</Text>
        <ShimmerText
          ref={primaryContentRef}
          width={wvp(55)}
          text={getFormattedAmount(response?.data?.successfulPaymentAmount)}
          textStyle={[styles.content, { color: primaryContentColor }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      </View>
      <Divider style={styles.verticalDivider} />
      <View style={styles.paddingV}>
        <Text style={styles.header}>{Strings.TOT_PENDING_PAYMENT}</Text>
        <ShimmerText
          ref={secondaryContentRef}
          width={wvp(55)}
          text={getFormattedAmount(response?.data?.pendingPaymentAmount)}
          textStyle={[styles.content, { color: secondaryContentColor }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      </View>
      <Divider style={styles.verticalDivider} />
      <View style={styles.paddingV}>
        <Text style={styles.header}>{Strings.TOT_FAILED_PAYMENT}</Text>
        <ShimmerText
          ref={teritiaryContentRef}
          width={wvp(55)}
          text={getFormattedAmount(response?.data?.failedPaymentAmount)}
          textStyle={[styles.content, { color: teritiaryContentColor }]}
          numberOfLines={1}
          ellipsizeMode="tail"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: colors.gunMetal.color,
    borderRadius: 6,
    marginHorizontal: wp(2),
    marginVertical: hp(1.5),
    paddingVertical: hp(1),
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  content: {
    ...fontConfig.default.semiBold,
    fontSize: 18,
    flexShrink: 1,
    marginHorizontal: wvp(12),
  },
  paddingV: {
    paddingVertical: hvp(8),
    alignItems: 'center',
    flex: 1,
  },
  verticalDivider: {
    width: 1,
    height: hvp(40),
    backgroundColor: colors.manatee.opacity10,
  },
});
