import React, { useEffect } from 'react';
import {
  View,
  Text,
  Linking,
  BackHandler,
  TouchableOpacity,
} from 'react-native';
import moment from 'moment';
import { getConfigValue } from '@zonofi/common';
import DeviceInfo from 'react-native-device-info';
import { colors, globalStyles, Strings, SVGS } from '@zonofi/zono-app';

export const CallScreen: React.FC = () => {
  const deepLink = getConfigValue('DEEP_LINK');

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    );
    return () => backHandler.remove();
  }, []);

  const handleAccept = () => {
    // Navigate to main screen or perform call connect
    console.log('Call accepted');
    Linking.openURL(`${deepLink}://open`);
    BackHandler.exitApp();
  };

  const handleDecline = () => {
    console.log('Call declined');
    BackHandler.exitApp(); // Closes the app
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.alCentJcCenter,
        globalStyles.pH48,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View>
        <View style={[globalStyles.flexRowAlCenter]}>
          <View
            style={[
              globalStyles.p10,
              globalStyles.borderRd100,
              { backgroundColor: colors['lightTheme'].snowColor },
            ]}
          >
            <SVGS.Logo width={16} height={16} style={globalStyles.borderRd4} />
          </View>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mL8,
              { color: colors['lightTheme'].black },
            ]}
          >
            {DeviceInfo.getApplicationName()}
            <Text style={{ color: colors['lightTheme'].dimGray }}>
              {` ${Strings.DOT_SEPERATOR_M} `}
            </Text>
            <Text>{moment().format('HH:mm')}</Text>
          </Text>
        </View>
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            globalStyles.mT8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.BUYER_X_WANTS_TO_CONNECT.replace('X', 'Pragya')}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesRegular16,
            globalStyles.mT8,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.REACH_OUT_TO_X.replace('X', 'Pragya')}
        </Text>
      </View>

      <View style={[globalStyles.mV16]}>
        <SVGS.TelephoneColored />
      </View>

      <View style={[globalStyles.mT20, globalStyles.gap16, { width: '100%' }]}>
        <ActionButton onPress={handleAccept} label={Strings.VIEW_MESSAGE} />
        <ActionButton
          onPress={handleDecline}
          label={Strings.IGNORE_MESSAGE}
          bgColor={colors['lightTheme'].dimGray}
        />
      </View>
    </View>
  );
};

interface ActionButtonProps {
  onPress: () => void;
  label: string;
  bgColor?: string;
  textColor?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  onPress,
  label,
  bgColor = colors['lightTheme'].black,
  textColor = colors['lightTheme'].white,
}) => (
  <TouchableOpacity
    activeOpacity={0.7}
    style={[
      globalStyles.pV16,
      globalStyles.borderRd12,
      { backgroundColor: bgColor },
    ]}
    onPress={onPress}
  >
    <Text
      style={[
        globalStyles.ttHovesDemiBold16,
        globalStyles.textAlignCenter,
        { color: textColor },
      ]}
    >
      {label}
    </Text>
  </TouchableOpacity>
);
