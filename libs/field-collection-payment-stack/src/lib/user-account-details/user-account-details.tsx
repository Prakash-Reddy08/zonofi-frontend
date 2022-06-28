import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { PaymentSource, PaymentType, Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UserAccountDetailsProps {
  source: 'from' | 'to';
  type: 'upi' | 'bank';
  name?: string;
  upi?: { id: string; logo: string };
  account?: { number: string; micr: string; logo: string };
}

export const UserAccountDetails: React.FC<UserAccountDetailsProps> = ({
  source,
  type,
  name,
  upi,
  account,
}) => {
  switch (type) {
    case PaymentType.UPI:
      return (
        <View style={styles.row}>
          <View style={styles.image}>
            {upi?.logo && (
              <SvgAsset SVGComponent={upi?.logo} height={35} width={35} />
            )}
          </View>
          <View style={styles.marginL10}>
            <Text style={styles.boldText}>
              {`${source === 'from' ? Strings.FROM : Strings.TO}: ${name}`}
            </Text>
            <Text style={styles.lightText}>{upi?.id}</Text>
          </View>
        </View>
      );
    case PaymentType.BANK:
      return (
        <View style={styles.row}>
          <View style={styles.image}>
            {account?.logo && (
              <SvgAsset SVGComponent={account?.logo} height={35} width={35} />
            )}
          </View>
          <View style={styles.marginL10}>
            <Text style={styles.boldText}>
              {`${
                source === PaymentSource.FROM ? Strings.FROM : Strings.TO
              }: ${name}`}
            </Text>
            <Text
              style={styles.lightText}
            >{`${Strings.ACCOUNT}: ${account?.number}`}</Text>
            <Text
              style={styles.lightText}
            >{`${Strings.MICR}: ${account?.micr}`}</Text>
          </View>
        </View>
      );
    default:
      return (
        <View style={styles.row}>
          <View style={styles.image}>
            {upi?.logo && (
              <SvgAsset SVGComponent={upi?.logo} height={35} width={35} />
            )}
          </View>
          <View style={styles.marginL10}>
            <Text style={styles.boldText}>
              {`${
                source === PaymentSource.FROM ? Strings.FROM : Strings.TO
              }: ${name}`}
            </Text>
            <Text style={styles.lightText}>{upi?.id}</Text>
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
  marginL10: { marginLeft: wp(10) },
});
export default UserAccountDetails;
