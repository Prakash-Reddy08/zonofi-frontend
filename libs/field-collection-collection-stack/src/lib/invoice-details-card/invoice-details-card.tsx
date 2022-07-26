import React from 'react';
import { fontConfig, ShimmerPlaceHolder } from '@zonofi/design-system';
import {
  colors,
  GradientBorderCard,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  InvoiceDetailsCardType,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface InvoiceDetailsCardProps {
  type: 'now' | 'next';
  invoiceAmount: string;
  invoiceDate: string;
  invoiceNumber: string;
  dueDays: number | undefined;
  onPress?: () => void;
  isLoading?: boolean;
}

export const InvoiceDetailsCard: React.FC<InvoiceDetailsCardProps> = ({
  type,
  invoiceAmount,
  invoiceDate,
  invoiceNumber,
  dueDays,
  onPress,
  isLoading = false,
}) => {
  const ref = React.useRef<ShimmerTextRefObject>(null);
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);

  const isTypeNow = () => {
    if (type === InvoiceDetailsCardType.NOW) {
      return true;
    } else {
      return false;
    }
  };
  React.useEffect(() => {
    if (!isLoading) {
      ref.current?.show();
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
    } else {
      ref.current?.hide();
      ref1.current?.hide();
      ref2.current?.hide();
      ref3.current?.hide();
    }
  }, [isLoading]);
  return (
    <TouchableOpacity disabled={!isTypeNow()} onPress={onPress}>
      <GradientBorderCard
        firstColor={colors.redVioletLinearGradient.firstColor}
        secondColor={colors.redVioletLinearGradient.secondColor}
        borderRadius={10}
        borderWidth={isTypeNow() ? 1.5 : 0}
        innerCardStyle={styles.column}
        outerCardStyle={{ marginVertical: hp(1) }}
      >
        <View style={styles.topContainer}>
          <View style={styles.row}>
            <RoundedGradientIcon
              colors={Object.values(colors.mintTealBlueLinearGradient)}
              iconDetails={{
                iconColor: colors.white.color,
                iconName: 'coins',
                iconSize: 15,
                iconType: 'font-awesome5',
              }}
            />
            <View style={styles.amountInfoContainer}>
              <View
                style={[
                  {
                    backgroundColor: isTypeNow()
                      ? colors.mediumAquamarine.color
                      : colors.jakarta.color,
                  },
                  styles.tagContainer,
                ]}
              >
                <Text style={styles.tag}>
                  {isTypeNow() ? Strings.BE_PAID_NOW : Strings.NEXT_PAYMENT}
                </Text>
              </View>
              {isTypeNow() ? (
                <ShimmerText
                  ref={ref}
                  text={Strings.AMOUNT_RUPPES.replace('X', invoiceAmount)}
                  textStyle={styles.amount}
                />
              ) : (
                <Text style={styles.amount}>
                  {Strings.AMOUNT_RUPPES.replace('X', invoiceAmount)}
                </Text>
              )}
            </View>
          </View>
          <TouchableOpacity disabled={!isTypeNow()}>
            <Icon
              name="arrow-circle-right"
              type="font-awesome"
              color={isTypeNow() ? colors.white.color : colors.arsenic.color}
              size={40}
            />
          </TouchableOpacity>
        </View>
        <Divider style={styles.divider} />
        <View style={styles.bottomContainer}>
          <View style={styles.column}>
            <Text style={styles.header}>{Strings.INVOICE_DATE}</Text>
            {isTypeNow() ? (
              <ShimmerText
                ref={ref1}
                text={invoiceDate}
                textStyle={styles.subheader}
                width={wp(15)}
              />
            ) : (
              <Text style={styles.subheader}>{invoiceDate}</Text>
            )}
          </View>
          <View style={styles.column}>
            <Text style={styles.header}>{Strings.INVOICE_SHORT_NUMBER}</Text>
            {isTypeNow() ? (
              <ShimmerText
                ref={ref2}
                text={invoiceNumber}
                textStyle={styles.subheader}
                width={wp(15)}
              />
            ) : (
              <Text style={styles.subheader}>{invoiceNumber}</Text>
            )}
          </View>
          <View style={styles.column}>
            <Text style={styles.header}>{Strings.OVER_DUE_BY}</Text>
            {isTypeNow() ? (
              !_.isUndefined(dueDays) && (dueDays>0) && (
                <ShimmerText
                  ref={ref3}
                  text={Strings.DAYS.replace('X', dueDays)}
                  textStyle={styles.subheader}
                  width={wp(15)}
                />
              )
            ) : (
              <Text style={styles.subheader}>
                {Strings.DAYS.replace('X', dueDays)}
              </Text>
            )}
          </View>
        </View>
      </GradientBorderCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  topContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  row: { flexDirection: 'row' },
  column: { flexDirection: 'column' },
  amountInfoContainer: { paddingLeft: wp(3) },
  amount: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  tagContainer: {
    width: wp(30),
    height: hp(3),
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tag: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.darkJungleGreen.color,
    height: 2,
    marginVertical: hp(1.7),
  },
  bottomContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  header: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  subheader: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
  },
});
