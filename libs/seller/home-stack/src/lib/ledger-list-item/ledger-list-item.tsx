import { ShimmerText } from '@zonofi/field-collection-design-system';
import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import {
  getFormattedAmount,
  getFormattedDate,
  StatusVariants,
  voucherType,
} from '@zonofi/seller-utilities';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface LedgerListItemProps {
  date: string;
  transactionType: string;
  docNo: string;
  credit: number;
  debit: number;
  isLoading: boolean;
  voucher: string;
}

export const LedgerListItem: React.FC<LedgerListItemProps> = ({
  date,
  transactionType,
  docNo,
  credit,
  debit,
  isLoading,
  voucher,
}) => {
  const formattedCredit =
    credit === 0 ? Strings.EMPTY : getFormattedAmount(credit);
  const formattedDebit =
    debit === 0 ? Strings.EMPTY : getFormattedAmount(debit);

  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);
  const ref5 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    if (!isLoading) {
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
      ref4.current?.show();
      ref5.current?.show();
    } else {
      ref1.current?.hide();
      ref2.current?.hide();
      ref3.current?.hide();
      ref4.current?.hide();
      ref5.current?.hide();
    }
  }, [isLoading]);

  const tagText = voucherType.find((x) => x.type === voucher)?.name;

  return (
    <View>
      <ShimmerText
        ref={ref1}
        text={getFormattedDate(date, 'long-simple')}
        textStyle={styles.date}
      />
      <View style={styles.container}>
        <View style={styles.padding}>
          <Tag variant={StatusVariants.NEUTRAL} text="CREDIT MEMO" />
          <ShimmerText
            ref={ref2}
            text={transactionType}
            textStyle={styles.regularText14}
          />
          <ShimmerText
            ref={ref3}
            text={Strings.DOC_NO.replace('X', docNo)}
            textStyle={[
              styles.regularText12,
              {
                color: colors.manatee.color,
              },
            ]}
          />
        </View>
        <View style={styles.center}>
          <ShimmerText
            ref={ref4}
            text={formattedCredit}
            textStyle={[
              styles.regularText12,
              {
                color: colors.munsellGreen.color,
              },
            ]}
          />
        </View>
        <View style={styles.center}>
          <ShimmerText
            ref={ref5}
            text={formattedDebit}
            textStyle={[
              styles.regularText12,
              {
                color: colors.venetianRed.color,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  date: {
    ...fontConfig.default.regular,
    fontSize: 12,
    lineHeight: hvp(36),
    color: colors.white.color,
  },
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    borderRadius: 6,
    paddingVertical: hvp(12),
    paddingHorizontal: wvp(10),
    flexDirection: 'row',
  },
  padding: { paddingRight: wvp(80) },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: hvp(18),
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wvp(25),
  },
  regularText12: {
    ...fontConfig.default.regular,
    fontSize: 12,
    lineHeight: hvp(14),
  },
});

export default LedgerListItem;
