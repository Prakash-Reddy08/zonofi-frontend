import { Text, View } from 'react-native';
import { AuthStackNavProps } from '../../navigation';
import {
  AuthState,
  OtpCodeField,
  SVGS,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useState } from 'react';

export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const mfaStatus = route?.params?.mfaStatus;
  const isMobile = route?.params?.isMobile;

  const [authState, setAuthState] = useState<AuthState>({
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
        <SVGS.PharmarackVertical />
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
