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
import { SVGS } from '../assets';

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
      disabled={_.isUndefined(onPress)}
      onPress={onPress}
      style={[
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.mL4,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
        globalStyles.shadowLight,
      ]}
    >
      {comingSoon && (
        <View
          style={[
            { backgroundColor: colors['lightTheme'].cashyGreenOpacity20 },
            globalStyles.pV2,
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold6,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].cashyGreen },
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
          globalStyles.pH12,
          globalStyles.pB12,
          globalStyles.gap12,
          !comingSoon && globalStyles.pT14,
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
