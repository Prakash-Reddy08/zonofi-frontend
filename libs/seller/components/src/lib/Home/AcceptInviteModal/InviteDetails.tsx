import React, { useContext } from 'react';
import {
  PrincipalInvite,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import {
  Button,
  Environment,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Image, Text, TouchableOpacity } from 'react-native';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';

export interface InviteDetailsProps {
  selectedInvite: PrincipalInvite;
  onAcceptInvite: () => any;
  isLoading: boolean;
}

export const InviteDetails: React.FC<InviteDetailsProps> = ({
  selectedInvite,
  onAcceptInvite,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();
  const userData = useAppSelector(getUserData);
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const renderItem = (
    heading: string,
    info: string,
    width: string,
    error?: string,
    icon?: any
  ) => {
    return (
      <View
        style={[
          styles.detailsItem,
          // @ts-ignore
          { width: width },
        ]}
      >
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
              { ...theme.fontConfig.medium, color: colors.persianRed.color },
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
        {isZonoDigital ? (
          <Image
            source={{
              uri: Z_SVGS.ZonoLogo,
            }}
            style={[
              // styles.logo1,
              {
                borderColor: colors.chineseWhite.opacity40,
                height: 'auto',
                width: '100%',
                minHeight: 100,
                maxWidth: 100,
              },
            ]}
          />
        ) : (
          <Image
            source={{
              uri:
                connectedPOD.pod === 'pharmConnect'
                  ? Z_SVGS.PharmarackVertical
                  : Z_SVGS.ZonoLogo,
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
        )}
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
            userData?.mobile !== selectedInvite?.phone ? 'Not Verified' : '',
            userData?.mobile !== selectedInvite?.phone ? (
              <Icon
                type="material-community"
                name="new-box"
                size={18}
                style={{ marginRight: 2 }}
              />
            ) : (
              ''
            )
          )}
          {renderItem(
            'Email Id',
            selectedInvite?.customerDetails?.email,
            '48%',
            userData?.email !== selectedInvite?.customerDetails?.email
              ? 'Not Verified'
              : '',
            userData?.email !== selectedInvite?.customerDetails?.email ? (
              <Icon
                type="material-community"
                name="new-box"
                size={18}
                style={{ marginRight: 2 }}
              />
            ) : (
              ''
            )
          )}
        </View>
      </View>
      <View style={styles.button}>
        <Button
          variant={!isLoading ? 'gradient' : 'plain'}
          text={isLoading ? 'Please Wait...' : 'Verify & Accept'}
          onPress={onAcceptInvite}
          disabled={isLoading}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={colors.chineseWhite.primary}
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
    overflow: 'hidden',
  },
  logos: {
    flexDirection: 'row',
    justifyContent: 'center',
    // @ts-ignore
    marginBottom: '2rem',
  },
  logo1: {
    // @ts-ignore
    marginRight: '2rem',
  },
  logo2: {
    // @ts-ignore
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
    // @ts-ignore
    marginVertical: '2rem',
    alignItems: 'flex-start',
  },
  detailsRow1: {
    flexDirection: 'row',
    width: '100%',
    // @ts-ignore
    marginBottom: '2rem',
  },
  detailsRow2: {
    flexDirection: 'row',
    width: '100%',
    // @ts-ignore
    marginBottom: '2rem',
  },
  detailsRow3: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 40,
    // @ts-ignore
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
