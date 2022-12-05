import { Z_SVGS, Button } from '@zonofi/seller-design-system';
import {
  getKycData,
  getKycStatus,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  KYCStatus,
  KYCStepStatus,
  Strings,
} from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import KycSubmitInfoItem from '../kyc-submit-info-item/kyc-submit-info-item';

/* eslint-disable-next-line */
export interface KycSubmitInfoProps {
  navigateOnRejected: () => void;
  navigateOnApproved: () => void;
}

export const KycSubmitInfo: React.FC<KycSubmitInfoProps> = ({
  navigateOnApproved,
  navigateOnRejected,
}) => {
  const kycDetails = useAppSelector(getKycData);
  const kycStatus = useAppSelector(getKycStatus);

  const data = [
    {
      heading: 'Business Name',
      value: useAppSelector(getWorkspace)?.businessDetails?.companyName ?? '',
      status:
        kycStatus === KYCStatus.SUBMIT ? KYCStepStatus.PENDING : kycStatus,
    },
    {
      heading: 'PAN Card Number',
      value:
        kycDetails?.kycSteps?.find((x) => x.kycStepType === KYCStatus.PAN)
          ?.panNumber ?? '',
      status:
        kycStatus === KYCStatus.SUBMIT
          ? KYCStepStatus.PENDING
          : kycDetails?.kycSteps?.find((x) => x.kycStepType === KYCStatus.PAN)
              ?.kycStepStatus ?? KYCStepStatus.PENDING,
    },
    {
      heading: 'Aadhar card number',
      value:
        kycDetails?.kycSteps?.find((x) => x.kycStepType === KYCStatus.AADHAR)
          ?.aadharNumber ?? '',
      status:
        kycStatus === KYCStatus.SUBMIT
          ? KYCStepStatus.PENDING
          : kycDetails?.kycSteps?.find(
              (x) => x.kycStepType === KYCStatus.AADHAR
            )?.kycStepStatus ?? KYCStepStatus.PENDING,
    },
    {
      heading: 'Account number',
      value:
        `********${kycDetails?.kycSteps
          ?.find((x) => x.kycStepType === KYCStatus.BANK)
          ?.bankAccountNumber?.slice(-4)}` ?? '',
      status:
        kycStatus === KYCStatus.SUBMIT
          ? KYCStepStatus.PENDING
          : kycDetails?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)
              ?.kycStepStatus ?? KYCStepStatus.PENDING,
    },
  ];

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      {kycStatus === KYCStatus.APPROVED ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.boldText}>
            You eKYC process have successfully completed
          </Text>
          <View style={{ marginVertical: hp(10) }}>
            <Z_SVGS.KycSuccess />
          </View>
          <Text style={styles.regularText}>
            Get stared to upload invoices and receive payments
          </Text>
        </View>
      ) : kycStatus === KYCStatus.REJECTED ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.boldText}>Oops! Something went wrong </Text>
          <Text style={styles.boldText16}>
            Your PAN Card number is incorrect.
          </Text>
          <View style={{ marginVertical: hp(3) }}>
            <Z_SVGS.KycFail />
          </View>
        </View>
      ) : (
        <View style={{ alignItems: 'center' }}>
          <View style={{ marginVertical: hp(3) }}>
            <Z_SVGS.KycSubmit />
          </View>
          <Text style={styles.boldText}>
            Your eKYC process have successfully submitted. Its under process
          </Text>
        </View>
      )}
      <View
        style={{
          paddingHorizontal: wp(15),
          paddingVertical: hp(2),
        }}
      >
        {!(kycStatus === KYCStatus.APPROVED) &&
          data.map(({ heading, value, status }, index) => {
            return (
              <KycSubmitInfoItem
                key={index}
                variant={status}
                value={value}
                heading={heading}
              />
            );
          })}
      </View>
      {kycStatus === KYCStatus.REJECTED ? (
        <Text style={styles.regularText}>
          Please enter the correct details and submit again
        </Text>
      ) : null}
      {kycStatus === KYCStatus.REJECTED ? (
        <Button
          variant="gradient"
          text={Strings.MAKE_CHANGES}
          onPress={navigateOnRejected}
        />
      ) : kycStatus === KYCStatus.APPROVED ? (
        <Button
          variant="gradient"
          text={Strings.GET_STARTED}
          onPress={navigateOnApproved}
        />
      ) : (
        <View style={{ height: hp(15) }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 20,
    color: colors.white.color,
    lineHeight: 24,
    textAlign: 'center',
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
