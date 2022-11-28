import { Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import KycSubmitInfoItem from '../kyc-submit-info-item/kyc-submit-info-item';

/* eslint-disable-next-line */
export interface KycSubmitInfoProps {
  isVerified: boolean;
}

export const KycSubmitInfo: React.FC<KycSubmitInfoProps> = ({ isVerified }) => {
  const data = isVerified
    ? [
        {
          heading: 'Business Name',
          value: 'Sri Karilali Amman',
          status: 'success',
        },
        { heading: 'PAN Card Number', value: 'DZ0033456789', status: 'failed' },
        {
          heading: 'Aadhar card number',
          value: '00334567894',
          status: 'success',
        },
        { heading: 'Account number', value: '******2234', status: 'failed' },
      ]
    : [
        {
          heading: 'Business Name',
          value: 'Sri Karilali Amman',
          status: 'submitted',
        },
        {
          heading: 'PAN Card Number',
          value: 'DZ0033456789',
          status: 'submitted',
        },
        {
          heading: 'Aadhar card number',
          value: '00334567894',
          status: 'submitted',
        },
        { heading: 'Account number', value: '******2234', status: 'submitted' },
      ];

  const isSuccess =
    data.filter((x) => x.status === 'success').length === data.length;
  return (
    <View>
      {isVerified ? (
        isSuccess ? (
          <View>
            <Text style={styles.boldText}>
              You eKYC process have successfully completed
            </Text>
            <Z_SVGS.KycSuccess />
          </View>
        ) : (
          <View>
            <Text style={styles.boldText}>Oops! Something went wrong </Text>
            <Text style={styles.boldText16}>
              Your PAN Card number is incorrect.
            </Text>
            <Z_SVGS.KycFail />
          </View>
        )
      ) : (
        <View>
          <Text style={styles.boldText}>
            Your eKYC process have successfully submitted. Its under process
          </Text>
          <Z_SVGS.KycSubmit />
        </View>
      )}
      {!isSuccess &&
        data.map(({ heading, value, status }) => {
          return (
            <KycSubmitInfoItem
              variant={status}
              value={value}
              heading={heading}
            />
          );
        })}
      {isVerified ? (
        isSuccess ? (
          <Text style={styles.regularText}>
            Get stared to upload invoices and receive payments
          </Text>
        ) : (
          <Text style={styles.regularText}>
            Please enter the correct details and submit again
          </Text>
        )
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 20,
    color: colors.white.color,
    lineHeight: 24,
  },
  boldText16: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: 19,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 17,
  },
});

export default KycSubmitInfo;
