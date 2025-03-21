import React from 'react';
import { AuthState } from '../types';
import { globalStyles } from '../styles';
import { SVGS } from '../assets';
import { View } from 'react-native';
import { OtpCodeField } from './otp-code-field';
import { PoweredBy } from './powered-by';
import { RouteProp, useRoute } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation';

export const OtpScreenView: React.FC = () => {
  const route = useRoute<RouteProp<AuthStackParamList, 'OtpScreen'>>();

  const mfaStatus = route?.params?.mfaStatus || false;
  const isMobile = route?.params?.isMobile;

  const [authState, setAuthState] = React.useState<AuthState>({
    channel: isMobile ? 'mobile' : 'email',
    firstVerified: false,
    inputValue: route?.params?.inputValue || '',
    otp: '',
    channelNotAvailable: route.params?.notAvailableChannel || 'none',
  });

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcFlexStart,
        globalStyles.pH36,
      ]}
    >
      <View style={[globalStyles.alignSelfFlexStart, globalStyles.mT80]}>
        <SVGS.LogoWithName height={70} width={110} />
      </View>
      <OtpCodeField
        mfaStatus={mfaStatus}
        authState={authState}
        setAuthState={setAuthState}
      />
      <PoweredBy />
    </View>
  );
};
