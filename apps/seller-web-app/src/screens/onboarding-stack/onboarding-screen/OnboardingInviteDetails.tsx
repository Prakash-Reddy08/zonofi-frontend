import React, { useContext, useMemo } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  CustomerInviteResponse,
  dispatch,
  updateIsInvite,
} from '@zonofi/seller-rtk-store';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import {
  Button,
  Environment,
  Strings,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import { Image, Text, TouchableOpacity } from 'react-native';
import { StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-dom';

interface OnboardingInviteScreen {
  inviteDetails: CustomerInviteResponse;
  acceptInvite: () => any;
}

export const OnboardingInviteScreen: React.FC<OnboardingInviteScreen> = ({
  inviteDetails,
  acceptInvite,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const navigate = useNavigate();

  const formatNumber = (mobileNumber: string) => {
    return mobileNumber;
    return (
      mobileNumber?.slice(0, 6) +
      '*'.repeat(3) +
      '*'.repeat(2) +
      mobileNumber?.slice(-3)
    );
  };
  const formatEmail = (email: string) => {
    return email;
    let username = email?.split('@')[0];
    if (username?.length > 3) {
      return (
        username.slice(0, 3) +
        '*'.repeat(username?.length - 6) +
        username.slice(-4) +
        email.slice(email.indexOf('@'))
      );
    }
    return email;
  };

  const renderItem = (heading: string, info: string, width: string) => {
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
      </View>
    );
  };

  const isBtnDisabled = useMemo(() => {
    return false;
  }, [inviteDetails]);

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
              uri: Z_SVGS.PharmarackVertical,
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
              {inviteDetails?.seller?.shortName}
            </Text>{' '}
            to be part of{' '}
            <Text style={{ ...theme.fontConfig.semiBold }}>
              {isZonoDigital ? 'Zono Digital 2.0' : 'PharmConnect 2.0'}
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
          {renderItem(
            'GST Number',
            formatNumber(inviteDetails?.inviteDetails?.gstin),
            '48%'
          )}
        </View>
        <View style={styles.detailsRow2}>
          {renderItem('Firm Name', inviteDetails?.buyer?.name, '100%')}
        </View>
        <View style={styles.detailsRow3}>
          {renderItem(
            'Mobile Number',
            formatNumber('+91 ' + inviteDetails?.buyer?.phone?.slice(3)),
            '48%'
          )}
          {renderItem(
            'Email Id',
            formatEmail(inviteDetails?.buyer?.email),
            '48%'
          )}
        </View>
      </View>
      <View style={styles.button}>
        <TouchableOpacity
          style={[styles.loginBtn]}
          onPress={() => {
            dispatch(updateIsInvite(false));
            navigate('/login');
          }}
        >
          <Text
            style={[
              styles.loginBtnText,
              {
                ...theme.fontConfig.bold,
              },
            ]}
          >
            Go to Login
          </Text>
        </TouchableOpacity>
        <Button
          disabled={isBtnDisabled}
          variant={isBtnDisabled ? 'plain' : 'gradient'}
          text={'Verify & Accept'}
          onPress={isBtnDisabled ? () => {} : acceptInvite}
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
      </View>
      <Text style={[styles.tandc, { color: colors.gray.primary }]}>
        {Strings.AGREE_T_AND_C}
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.tandcLink}>Terms & Conditions</Text>
        </TouchableOpacity>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    paddingHorizontal: 55,
    paddingVertical: 45,
    borderRadius: 10,
    // @ts-ignore
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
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
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'stretch',
    // justifyContent: 'space-between',
    marginBottom: 10,
  },
  buttonOuter: {
    marginLeft: 5,
    flex: 1,
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  loginBtn: {
    marginRight: 5,
    // @ts-ignore
    border: '1px solid #5281B0',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
  },
  loginBtnText: {
    color: '#5281B0',
    textAlign: 'center',
    fontSize: 16,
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
