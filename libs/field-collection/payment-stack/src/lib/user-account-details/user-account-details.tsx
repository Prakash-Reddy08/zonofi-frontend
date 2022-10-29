import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';
import {
  colors,
  RoundedGradientIcon,
  ShimmerText,
} from '@zonofi/field-collection-design-system';
import {
  getValueFromKey,
  ManualTabs,
  PaymentSource,
  PaymentType,
  RecordPaymentInputFormKeys,
  ShimmerTextRefObject,
  Strings,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import {
  getManualFormSelectedTab,
  getManualPaymentForm,
  store,
} from '@zonofi/zono-money-store';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UserAccountDetailsProps {
  source: 'from' | 'to';
  type: 'upi' | 'bank' | 'manual';
  customerName?: string;
  name?: string;
  upi?: { id: string; logo: string };
  account?: { number: string; micr: string; logo: string };
  loading?: boolean;
}

export const UserAccountDetails: React.FC<UserAccountDetailsProps> = ({
  source,
  type,
  name,
  upi,
  account,
  loading = false,
}) => {
  const nameRef = React.useRef<ShimmerTextRefObject>(null);
  const upiRef = React.useRef<ShimmerTextRefObject>(null);
  const accountRef = React.useRef<ShimmerTextRefObject>(null);
  const micrRef = React.useRef<ShimmerTextRefObject>(null);
  const chequeNumberRef = React.useRef<ShimmerTextRefObject>(null);
  const chequeDateRef = React.useRef<ShimmerTextRefObject>(null);
  const selectedTab = useAppSelector(getManualFormSelectedTab);
  const formValues = useAppSelector(getManualPaymentForm) ;

  React.useEffect(() => {
    if (type === 'upi') {
      !loading ? upiRef.current?.show() : upiRef.current?.hide();
    } else {
      if (!loading) {
        nameRef.current?.show();
        accountRef.current?.show();
        micrRef.current?.show();
      } else {
        nameRef.current?.hide();
        accountRef.current?.hide();
        micrRef.current?.hide();
      }
    }

    setTimeout(() => {
      chequeNumberRef.current?.show();
      chequeDateRef.current?.show();
    }, 500);
  }, [loading]);

  switch (type) {
    case PaymentType.UPI:
      return (
        <View style={styles.row}>
          <RoundedGradientIcon
            iconDetails={{
              iconName: 'money-check-alt',
              iconType: 'font-awesome5',
              iconColor: colors.white.color,
              iconSize: 15,
            }}
            colors={Object.values(colors.mintTealBlueLinearGradient)}
          />
          <View style={styles.marginL10}>
            <ShimmerText
              text={`${source === 'from' ? Strings.FROM : Strings.TO}: ${name}`}
              textStyle={styles.boldText}
              ref={nameRef}
            />
            <ShimmerText
              text={upi?.id ?? ''}
              textStyle={styles.lightText}
              ref={upiRef}
            />
          </View>
        </View>
      );
    case PaymentType.BANK:
      return (
        <View style={styles.row}>
          <RoundedGradientIcon
            iconDetails={{
              iconName: 'bank',
              iconType: 'font-awesome',
              iconColor: colors.white.color,
              iconSize: 15,
            }}
            colors={Object.values(colors.mintTealBlueLinearGradient)}
          />
          <View style={styles.marginL10}>
            <Text style={styles.boldText}>
              {`${
                source === PaymentSource.FROM ? Strings.FROM : Strings.TO
              }: ${name}`}
            </Text>
            <ShimmerText
              text={`${Strings.ACCOUNT}: ${account?.number}`}
              textStyle={styles.lightText}
              ref={accountRef}
            />
            <ShimmerText
              text={`${Strings.MICR}: ${account?.micr}`}
              textStyle={styles.lightText}
              ref={micrRef}
            />
          </View>
        </View>
      );
    default:
      return (
        <View style={styles.row}>
          <RoundedGradientIcon
            iconDetails={{
              iconName: 'money-check-alt',
              iconType: 'font-awesome5',
              iconColor: colors.white.color,
              iconSize: 15,
            }}
            colors={Object.values(colors.mintTealBlueLinearGradient)}
          />
          <View style={styles.marginL10}>
            <ShimmerText
              text={`${source === 'from' ? Strings.FROM : Strings.TO}: ${name}`}
              textStyle={styles.boldText}
              ref={nameRef}
            />
            {selectedTab === ManualTabs.CASH ? (
              <Text style={styles.lightText}>{'Paid In cash'}</Text>
            ) : (
              <View>
                <ShimmerText
                  text={`${Strings.CHEQUE_NUMBER}: ${
                    getValueFromKey(
                      RecordPaymentInputFormKeys.CHQNUMBER,
                      formValues
                    )?.value
                  }`}
                  textStyle={styles.lightText}
                  ref={chequeNumberRef}
                />
                <ShimmerText
                  text={`${Strings.CHEQUE_DATE}: ${
                    getValueFromKey(
                      RecordPaymentInputFormKeys.CHQDAY,
                      formValues
                    )?.value
                  }`}
                  textStyle={styles.lightText}
                  ref={chequeDateRef}
                />
              </View>
            )}
          </View>
        </View>
      );
  }
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', padding: hp(2) },
  image: {
    justifyContent: 'center',
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  marginL10: { marginLeft: wp(5) },
});
export default UserAccountDetails;
