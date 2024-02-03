import React, { useContext, useEffect, useMemo, useState } from 'react';
import { SVGS } from '@zonofi/seller-components';
import {
  CustomerInviteResponse,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import { Image, Text, TouchableOpacity } from 'react-native';
import { StyleSheet, View } from 'react-native';

interface OnboardingInviteScreen {
  inviteDetails: CustomerInviteResponse;
  setScreen: (val: number) => any;
}

export const OnboardingInviteScreen: React.FC<OnboardingInviteScreen> = ({
  inviteDetails,
  setScreen,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();

  const [sendOtp, sendOtpResponse] = useSendOTPMutation();

  const renderItem = (heading: string, info: string, width: string) => {
    return (
      <View style={[styles.detailsItem, { width: width }]}>
        <Text
          style={[
            styles.detailsHeading,
            { color: colors.eerieBlack.opacity40 },
            { ...theme.fontConfig.bold },
          ]}
        >
          {heading?.length !== 0 ? heading : '-'}
        </Text>
        <Text style={[styles.detailsInfo, { ...theme.fontConfig.semiBold }]}>
          {info?.length !== 0 ? info : '-'}
        </Text>
      </View>
    );
  };

  const onAccept = () => {
    sendOtp({
      authChannel: 'mobile',
      mobile: inviteDetails?.buyer?.phone,
      inviteId: inviteDetails?.inviteId,
    });
  };

  useEffect(() => {
    if (sendOtpResponse?.isSuccess && sendOtpResponse?.data) {
      // Go to verify OTP
    //   setScreen(1);
    }
  }, [sendOtpResponse]);

  const isBtnDisabled = useMemo(() => {
    return (
      inviteDetails?.buyer?.phone?.length === 0 || sendOtpResponse?.isLoading
    );
  }, [inviteDetails]);

  return (
    <View style={styles.root}>
      <View style={styles.logos}>
        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={[
            // styles.logo1,
            {
              borderColor: colors.chineseWhite.opacity40,
              height: 'auto',
              width: '100%',
              minHeight: 50,
              maxWidth: 100,
            },
          ]}
        />
        {/* <View
          style={[
            { borderColor: colors.chineseWhite.opacity40 },
            styles.divider,
          ]}
        ></View>

        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={[
            styles.logo2,
            {
              height: 40,
              width: 80,
            },
          ]}
        /> */}
      </View>
      <View style={styles.message}>
        <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
          Accept Invite
        </Text>
        <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
          <Text>
            Hello, You are invited by{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              {inviteDetails?.seller?.shortName}
            </Text>{' '}
            to be part of{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              PharmConnect 2.0
            </Text>{' '}
            <br />
            Digital Supply Chain Network.
          </Text>
        </Text>
      </View>
      <View style={styles.details}>
        <View style={styles.detailsRow1}>
          {renderItem(
            'Customer Code',
            inviteDetails?.buyer?.customerCode,
            '48%'
          )}
          {renderItem('GST Number', inviteDetails?.inviteDetails?.gstin, '48%')}
        </View>
        <View style={styles.detailsRow2}>
          {renderItem('Firm Name', inviteDetails?.buyer?.name, '100%')}
        </View>
        <View style={styles.detailsRow3}>
          {renderItem(
            'Mobile Number',
            '+91 ' + inviteDetails?.buyer?.phone?.slice(3),
            '48%'
          )}
          {renderItem('Email Id', inviteDetails?.buyer?.email, '48%')}
        </View>
      </View>
      <View style={styles.button}>
        <Button
          disabled={isBtnDisabled}
          variant={isBtnDisabled ? 'plain' : 'gradient'}
          text={
            sendOtpResponse?.isLoading ? 'Sending OTP...' : 'Verify & Accept'
          }
          onPress={isBtnDisabled ? () => {} : onAccept}
          plainColor={colors.chineseWhite.primary}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            {
              ...theme.fontConfig.bold,
              color: colors.white.color,
            },
          ]}
          outerStyle={styles.buttonOuter}
        />
        <Text style={[styles.tandc, { color: colors.gray.primary }]}>
          {Strings.AGREE_T_AND_C}
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.tandcLink}>Terms & Conditions</Text>
          </TouchableOpacity>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    paddingHorizontal: 55,
    paddingVertical: 45,
    borderRadius: 10,
  },
  logos: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: '2rem',
  },
  logo1: {
    marginRight: '2rem',
  },
  logo2: {
    marginLeft: '2rem',
  },
  divider: {
    borderWidth: 1,
  },
  message: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 14,
    textAlign: 'center',
  },
  details: {
    marginVertical: 40,
    alignItems: 'flex-start',
  },
  detailsRow1: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: '2rem',
  },
  detailsRow2: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: '2rem',
  },
  detailsRow3: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 40,
    marginBottom: '1rem',
  },
  detailsItem: {
    alignItems: 'flex-start',
  },
  detailsHeading: {
    fontSize: 12,
  },
  detailsInfo: {
    fontSize: 14,
  },
  detailsError: {
    fontSize: 12,
    alignItems: 'center',
    display: 'flex',
  },
  button: {
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  buttonOuter: {
    marginBottom: 10,
  },
  tandc: {
    fontSize: 13,
    textAlign: 'center',
  },
  note: {
    fontSize: 12,
  },
  tandcLink: {
    color: colors.apple.secondary,
    textDecorationLine: 'underline',
  },
});
