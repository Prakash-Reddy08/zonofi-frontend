import React, { useState } from 'react';
import { AuthStackNavProps } from '../../navigation';
import LinearGradient from 'react-native-linear-gradient';
import {
  AddChannelView,
  AuthState,
  OtpCodeField,
  PoweredBy,
  Strings,
  Text,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { View } from 'react-native';
import _ from 'lodash';

export const AddAuthChannelScreen: React.FC<
  AuthStackNavProps<'AddAuthChannelScreen'>
> = ({ navigation, route }) => {
  const channel = 'email';
  const existingContact = route?.params?.existingContact;
  const inputIsMobileNumber = channel === 'mobile';

  const [otpSent, setOtpSent] = useState(false);

  const [authState, setAuthState] = React.useState<AuthState>({
    channel: channel,
    firstVerified: false,
    inputValue: '',
    otp: '',
    channelNotAvailable: channel,
  });

  return (
    <LinearGradient
      colors={[colors['lightTheme'].white, colors['lightTheme'].lavenderBlue]}
      start={{ x: 0, y: 0.4 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1 }}
    >
      <KeyboardAwareScrollView
        style={[globalStyles.pH12]}
        contentContainerStyle={[
          globalStyles.flexColAlCenterJcSpaceArnd,
          globalStyles.gap24,
        ]}
      >
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mT60,
            globalStyles.gap12,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.TWO_STEP_AUTH}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].textPrimary },
              globalStyles.mT40,
            ]}
          >
            {Strings.CHANNEL_NOT_REGISTERED.replace('X', channel)}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].textPrimary },
              globalStyles.textAlignCenter,
            ]}
          >
            {Strings.ADD_CHANNEL_TEXT.replace(
              'X',
              _.startCase(channel)
            ).replace('Y', inputIsMobileNumber ? 'mobile number' : 'email id')}
          </Text>
        </View>
        {!otpSent ? (
          <AddChannelView
            channel={channel}
            setOtpSent={setOtpSent}
            existingContact={existingContact}
            authState={authState}
            setAuthState={setAuthState}
          />
        ) : (
          <OtpCodeField
            mfaStatus={false}
            authState={authState}
            setAuthState={setAuthState}
            navigation={navigation}
            addNewChannel={true}
          />
        )}
        <PoweredBy />
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};
