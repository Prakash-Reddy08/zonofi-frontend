import { StyleProp, TextStyle, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { Strings } from '../constants';
import _ from 'lodash';
import { Text, TouchableEvent } from '../common';
import { TrackEventType } from '@zonofi/seller-rtk-store';

interface IconTextBoxProps {
  Icon: React.ReactNode;
  text: string;
  onPress?: () => void;
  comingSoon?: boolean;
  alignment?: 'row' | 'col';
  textStyle?: StyleProp<TextStyle>;
  eventType?: TrackEventType;
}

export const IconTextBox: React.FC<IconTextBoxProps> = ({
  Icon,
  text,
  onPress,
  comingSoon = false,
  alignment = 'row',
  textStyle = [globalStyles.ttHovesDemiBold16, globalStyles.mT4],
  eventType,
}) => {
  return (
    <TouchableEvent
      disabled={_.isUndefined(onPress) || comingSoon}
      onPress={onPress}
      eventType={eventType}
      style={[
        globalStyles.borderRd8,
        globalStyles.mL4,
        {
          backgroundColor: colors['lightTheme'].transparent,
        },
      ]}
    >
      {comingSoon && (
        <View
          style={[
            { backgroundColor: colors['lightTheme'].midGrey20Opacity },
            globalStyles.borderRd4,
            globalStyles.mT56,
            globalStyles.pH4,
            globalStyles.posAbsolute,
            globalStyles.alignSelfCenter,
            globalStyles.zIndex9999,
          ]}
        >
          <Text
            style={[
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold8,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.COMING_SOON.toUpperCase()}
          </Text>
        </View>
      )}
      <View
        style={[
          alignment === 'row'
            ? globalStyles.flexRowAlCenter
            : globalStyles.flexColAlCenterJcCenter,
          globalStyles.pH4,
          globalStyles.gap12,
          globalStyles.pT6,
        ]}
      >
        {Icon}
        <Text
          style={[
            textStyle,
            // globalStyles.mT4,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {text}
        </Text>
      </View>
    </TouchableEvent>
  );
};
