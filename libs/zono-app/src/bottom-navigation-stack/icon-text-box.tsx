import { StyleProp, TextStyle, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { Strings } from '../constants';
import _ from 'lodash';
import { Text } from '../common';

interface IconTextBoxProps {
  Icon: React.ReactNode;
  text: string;
  onPress?: () => void;
  comingSoon?: boolean;
  alignment?: 'row' | 'col';
  textStyle?: StyleProp<TextStyle>;
}

export const IconTextBox: React.FC<IconTextBoxProps> = ({
  Icon,
  text,
  onPress,
  comingSoon = false,
  alignment = 'row',
  textStyle = [globalStyles.ttHovesDemiBold16, globalStyles.mT4],
}) => {
  return (
    <TouchableOpacity
      disabled={_.isUndefined(onPress) || comingSoon}
      onPress={onPress}
      style={[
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
            globalStyles.borderRd4,
            globalStyles.mT56,
            globalStyles.pH4,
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
    </TouchableOpacity>
  );
};
