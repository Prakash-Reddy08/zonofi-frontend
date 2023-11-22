import React from 'react';
import { AuthState } from '../types';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Text, View } from 'react-native';
import { OtpCodeField } from './otp-code-field';

interface OtpScreenViewProps {
  navigation: any;
  route: any;
  inviteNumberVerificationRequired?: boolean;
  mfaActivationRequired?: boolean;
  onVerifyOtpSuccessCustomNavigation?: () => void;
  forPrincipalInvite?: boolean;
}

export const OtpScreenView: React.FC<OtpScreenViewProps> = ({
  navigation,
  route,
  inviteNumberVerificationRequired = false,
  mfaActivationRequired = false,
  onVerifyOtpSuccessCustomNavigation,
  forPrincipalInvite = false,
}) => {
  const mfaStatus = route?.params?.mfaStatus;
  const isMobile = route?.params?.isMobile;

  const [authState, setAuthState] = React.useState<AuthState>({
    channel: isMobile ? 'mobile' : 'email',
    firstVerified: false,
    inputValue: route?.params?.inputValue,
    otp: '',
  });

  const headingText = mfaStatus
    ? authState.firstVerified
      ? {
          text: Strings.CHANNEL_VERIFIED.replace(
            'X',
            authState.channel === 'mobile' ? 'email' : 'mobile'
          ),
          color: colors['lightTheme'].cashyGreen,
          icon: (
            <SVGS.AcceptTick
              //@ts-ignore
              height={12}
              width={12}
            />
          ),
        }
      : {
          text: Strings.MFA_ENABLED,
          color: colors['lightTheme'].textPrimary,
          icon: null,
        }
    : {
        text: Strings.REAL_TIME_INFO,
        color: colors['lightTheme'].textPrimary,
        icon: null,
      };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcSpaceArnd,
        globalStyles.pH16,
        { backgroundColor: 'white' },
      ]}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <SVGS.PharmConnectLogoWithName height={69} width={161} />
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.pV8,
            globalStyles.pH30,
          ]}
        >
          {headingText.icon}
          <Text
            style={[
              globalStyles.poppinRegular12,
              globalStyles.textAlignCenter,
              { color: headingText.color },
              headingText.icon && globalStyles.mL4,
            ]}
          >
            {headingText.text}
          </Text>
        </View>
      </View>
      <OtpCodeField
        mfaStatus={mfaStatus}
        authState={authState}
        setAuthState={setAuthState}
        navigation={navigation}
        onVerifyOtpSuccessCustomNavigation={onVerifyOtpSuccessCustomNavigation}
        forPrincipalInvite={forPrincipalInvite}
      />

      <View style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.POWERED_BY}{' '}
        </Text>
        <SVGS.PharmarackHorizontal height={80} width={80} />
      </View>
    </View>
  );
};
