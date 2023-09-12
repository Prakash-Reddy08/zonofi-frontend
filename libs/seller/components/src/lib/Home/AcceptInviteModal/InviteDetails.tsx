import { SVGS } from '@zonofi/commerce-design-system';
import {
  PrincipalInvite,
  dispatch,
  showToast,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import {
  Button,
  ErrorVariants,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Image, Text } from 'react-native';
import { StyleSheet, View } from 'react-native';

export interface InviteDetailsProps {
  selectedInvite: PrincipalInvite;
  setConnected: (value: boolean) => void;
  setVerifyContact: (value: boolean) => void;
  mobileNumber: string;
}

export const InviteDetails: React.FC<InviteDetailsProps> = ({
  selectedInvite,
  setConnected,
  setVerifyContact,
  mobileNumber,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();
  const [numberNotVerified, setNumberNotVerified] = useState(false);
  const [sendOTP, sendOTPResponse] = useSendOTPMutation();

  const verifyContact = () => {
    sendOTP({
      mobile: `091${mobileNumber}`,
    });
  };

  useEffect(() => {
    if (sendOTPResponse?.isSuccess && sendOTPResponse?.data) {
      setVerifyContact(true);
      if (sendOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG) {
        dispatch(
          showToast({
            canDisplay: true,
            message: sendOTPResponse?.data?.message,
            responseStatus: 'Error',
            type: ErrorVariants.WARNING,
          })
        );
      }
    } else if (
      sendOTPResponse?.isError &&
      //@ts-ignore
      sendOTPResponse?.error?.data?.statusCode == 422 &&
      //@ts-ignore

      sendOTPResponse?.error?.data?.message ===
        `Team invite not found for requested mobile 091${mobileNumber}`
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore

          message: sendOTPResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [sendOTPResponse]);

  const renderItem = (
    heading: string,
    info: string,
    width: string,
    error?: string
  ) => {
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
        {error ? (
          <Text
            style={[
              styles.detailsError,
              { ...theme.fontConfig.regular, color: colors.persianRed.color },
            ]}
          >
            {error}
          </Text>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.root}>
      <View style={styles.logos}>
        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={[
            styles.logo1,
            {
              borderColor: colors.chineseWhite.opacity40,
              height: 40,
              width: 80,
            },
          ]}
        />
        <View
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
        />
      </View>
      <View style={styles.message}>
        <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
          Accept Invite
        </Text>
        <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
          <Text>
            Hello, You are invited by{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              {selectedInvite?.inviteeUser?.firstName}
              {!_.isNull(selectedInvite?.inviteeUser?.lastName) &&
                selectedInvite?.inviteeUser?.lastName}
            </Text>{' '}
            to be part of{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              PharmConnect 2.0
            </Text>{' '}
            Digital Supply Chain Network.
          </Text>
        </Text>
      </View>
      <View style={styles.details}>
        <View style={styles.detailsRow1}>
          {renderItem(
            'Customer Code',
            selectedInvite?.customerDetails?.businessPAN,
            '48%'
          )}
          {renderItem(
            'GST Number',
            selectedInvite?.customerDetails?.gstin,
            '48%'
          )}
        </View>
        <View style={styles.detailsRow2}>
          {renderItem(
            'Firm Name',
            selectedInvite?.customerDetails?.companyName,
            '100%'
          )}
        </View>
        <View style={styles.detailsRow3}>
          {renderItem('Mobile Number', selectedInvite?.phone, '48%', '')}
          {renderItem(
            'Email Id',
            selectedInvite?.customerDetails?.email,
            '48%',
            ''
          )}
        </View>
        {/* <Text
          style={[
            styles.note,
            { ...theme.fontConfig.light, color: colors.eerieBlack.primary },
          ]}
        >
          {Strings.ACCEPT_TEAM_INVITE_NOTE.replace('X', 'Abbott')}
        </Text> */}
      </View>
      <View style={styles.button}>
        <Button
          variant="gradient"
          text={
            numberNotVerified ? 'Verify ' + selectedInvite?.phone : 'I Accept'
          }
          onPress={
            numberNotVerified ? () => verifyContact() : () => setConnected(true)
          }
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
          {numberNotVerified ? Strings.VERIFY_AND_AGREE : Strings.AGREE_T_AND_C}
          <Text>Terms & Conditions</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {},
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
  message: {},
  messageTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 14,
  },
  details: {
    marginVertical: '3rem',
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
    fontSize: 16,
  },
  detailsError: {
    fontSize: 12,
  },
  button: {
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
  },
  buttonOuter: {
    marginBottom: 10,
  },
  tandc: {
    fontSize: 13,
  },
  note: {
    fontSize: 12,
  },
});
