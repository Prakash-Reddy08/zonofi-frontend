import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { Strings } from '../constants';
import _ from 'lodash';
import { Copilot } from '../types';

interface IconTextBoxProps {
  Icon: React.ReactNode;
  text: string;
  onPress?: () => void;
  copilot?: Copilot;
  comingSoon?: boolean;
  alignment?: 'row' | 'col';
  textStyle?: StyleProp<TextStyle>;
}

export const IconTextBox: React.FC<IconTextBoxProps> = ({
  Icon,
  text,
  onPress,
  copilot,
  comingSoon = false,
  alignment = 'row',
  textStyle = [globalStyles.poppinSemiBold16, globalStyles.mT4],
}) => {
  return (
    <TouchableOpacity
      {...copilot}
      disabled={_.isUndefined(onPress) || comingSoon}
      onPress={onPress}
      style={[
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.mL4,
        {
          backgroundColor: 'transparent',
        },
      ]}
    >
      {comingSoon && (
        <View
          style={[
            {
              position: 'absolute',
              zIndex: 9999,
              alignSelf: 'center',
              backgroundColor: '#b3b9c433',
            },
            globalStyles.topBorderR8,
            globalStyles.mT16,
          ]}
        >
          <Text
            style={[
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold8,
              {
                color: '#172B4D',
              },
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
          globalStyles.pB12,
          globalStyles.gap12,
          globalStyles.pT14,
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
    </TouchableOpacity>
  );
};
