import { SVGS } from '@zonofi/commerce-design-system';
import {
  PrincipalInvite,
  dispatch,
  getWorkspaceId,
  showToast,
  useAcceptPrincipalInviteMutation,
  useAppSelector,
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
import { Image, Text, TouchableOpacity } from 'react-native';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';

export interface InviteDetailsProps {
  selectedInvite: PrincipalInvite;
  setConnected: (value: boolean) => void;
  setVerifyContact: (value: boolean) => void;
}

export const InviteDetails: React.FC<InviteDetailsProps> = ({
  selectedInvite,
  setConnected,
  setVerifyContact,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();
  const [sendOTP, sendOTPResponse] = useSendOTPMutation();
  const [acceptPrincipalInvite, acceptPrincipalInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const numberNotVerified = selectedInvite?.isConflict;
  const verifyContact = () => {
    sendOTP({
      mobile: `091${selectedInvite?.phone?.slice(3)}`,
      authChannel: 'mobile',
    });
  };

  const acceptInvite = () => {
    acceptPrincipalInvite({
      inviteId: selectedInvite?.id,
      workspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (
      acceptPrincipalInviteResponse?.isSuccess &&
      acceptPrincipalInviteResponse?.data
    ) {
      if (acceptPrincipalInviteResponse?.data?.success) {
        setConnected(true);
      }
    }
  }, [acceptPrincipalInviteResponse]);

  useEffect(() => {
    if (sendOTPResponse?.data) {
      setVerifyContact(true);
      if (
        sendOTPResponse?.data?.mobile?.message === Strings.OTP_MAX_LIMIT_MSG
      ) {
        dispatch(
          showToast({
            canDisplay: true,
            message: sendOTPResponse?.data?.mobile?.message,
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
        `Team invite not found for requested mobile ${
          '+91 ' + selectedInvite?.phone?.slice(3)
        }`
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
    } else if ((sendOTPResponse?.error as any)?.data?.message) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (sendOTPResponse?.error as any)?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [sendOTPResponse]);

  const renderItem = (
    heading: string,
    info: string,
    width: string,
    error?: string,
    icon?: any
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
            {icon}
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
              {selectedInvite?.senderWorkspace?.spaceName}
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
            selectedInvite?.customerDetails?.distributorCode,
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
          {renderItem(
            'Mobile Number',
            '+91 ' + selectedInvite?.phone?.slice(3),
            '48%',
            numberNotVerified ? 'Mobile number not linked' : '',
            <Icon
              type="material-community"
              name="new-box"
              size={18}
              style={{ marginRight: 2 }}
            />
          )}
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
          {Strings.ACCEPT_TEAM_INVITE_NOTE.replace('X', selectedInvite?.senderWorkspace?.spaceName)}
        </Text> */}
      </View>
      <View style={styles.button}>
        <Button
          variant="gradient"
          text={
            numberNotVerified
              ? 'Verify ' + '+91 ' + selectedInvite?.phone?.slice(3)
              : 'I Accept'
          }
          onPress={
            numberNotVerified ? () => verifyContact() : () => acceptInvite()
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
    overflow: 'hidden',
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
  message: {},
  messageTitle: {
    fontSize: 20,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 14,
  },
  details: {
    marginVertical: '2rem',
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
  tandcLink: {
    color: colors.apple.secondary,
    textDecorationLine: 'underline',
  },
});
