import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentReceiptProps {
  recieverName:string;
  receiverPaymentDetails:string
  amountPaid:string
  transactionId:string
}

export const PaymentReceipt:React.FC<PaymentReceiptProps> = ({
  receiverPaymentDetails,
  recieverName,
  amountPaid,
  transactionId
}) =>  {
  return (
    <View>
          <View style={styles.center}>
            <Text style={styles.regularText}>TO</Text>
            <Text style={[styles.regularText]}>{recieverName}</Text>
            <Text style={[styles.regularText, styles.green]}>
              {receiverPaymentDetails}
            </Text>
          </View>
          <View style={styles.center}>
            <View style={styles.row}>
              <SVGS.ZonoCoin />
              <Text style={[styles.regularText, styles.fontSize13]}>PAID</Text>
            </View>
            <Text style={[styles.regularText, styles.fontSize45]}>{`₹${amountPaid}`}</Text>
            <Text style={[styles.regularText, styles.fontSize14]}>
              April 11, 2022 at 9:37 AM
            </Text>
          </View>

          <View
            style={{
              backgroundColor: '#232630',
              width: wp(90),
              paddingHorizontal: 12,
              borderRadius: 10,
              marginTop: 30,
            }}
          >
            <View
              style={{
                paddingBottom: 13,
                paddingTop: 20,
                borderBottomColor: '#34353E',
                borderStyle: 'solid',
                borderBottomWidth: 1,
              }}
            >
              <Text
                style={{
                  ...fontConfig.default.circularStdRegular,
                  color: colors.zonoWhite.color,
                  fontSize: 14,
                  paddingVertical: 3,
                }}
              >
                From: Maxima Electricals
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <SVGS.ZonoCoin />
                <Text
                  style={{
                    ...fontConfig.default.circularStdMedium,
                    color: colors.zonoWhite.color,
                    fontSize: 14,
                  }}
                >
                  State Bank of India - 8889
                </Text>
              </View>
            </View>
            <View
              style={{
                paddingBottom: 13,
                paddingTop: 12,
                borderBottomColor: '#34353E',
                borderStyle: 'solid',
                borderBottomWidth: 1,
              }}
            >
              <Text
                style={{
                  ...fontConfig.default.circularStdRegular,
                  color: colors.zonoWhite.color,
                  fontSize: 14,
                }}
              >
                To: Suresh Verma
              </Text>
              <Text
                style={{
                  ...fontConfig.default.circularStdMedium,
                  color: colors.zonoWhite.color,
                  fontSize: 14,
                }}
              >
                sureshkumar223456@oksb
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingBottom: 22,
                paddingTop: 12,
              }}
            >
              <View>
                <Text
                  style={{
                    ...fontConfig.default.circularStdRegular,
                    color: colors.zonoWhite.color,
                    fontSize: 14,
                  }}
                >
                  Transaction ID
                </Text>
                <Text
                  style={{
                    ...fontConfig.default.circularStdMedium,
                    color: colors.zonoWhite.color,
                    fontSize: 14,
                  }}
                >
                  {transactionId}
                </Text>
              </View>
              <TouchableOpacity style={{ alignSelf: 'flex-end' }}>
                <Text
                  style={{
                    ...fontConfig.default.circularStdBold,
                    color: colors.zonoGreen.color,
                    fontSize: 12,
                  }}
                >
                  COPY
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
  );
}

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  green: { color: colors.zonoGreen.color },
  center: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  fontSize13: { fontSize: 13 },
  fontSize14: { fontSize: 14 },
  fontSize45: { fontSize: 45 },
});
