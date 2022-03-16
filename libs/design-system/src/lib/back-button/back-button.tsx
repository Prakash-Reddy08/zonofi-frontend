import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../colors/colors';
import { IconButton } from 'react-native-paper';

/* eslint-disable-next-line */
export interface BackButtonProps {
  goBack: () => void;
}

export const BackButton: React.FC<BackButtonProps> = ({ goBack }) => {
  return (
    <TouchableOpacity
      style={{
        backgroundColor: colors.zonoBlack.color,
        borderColor: colors.backButtonBorder.color,
        height: 30,
        width: 30,
        borderRadius: 20,
        marginRight: wp('10%'),
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={() => goBack()}
    >
      <Text
        style={{
          color: colors.zonoWhite.color,
          fontSize: 18,
          textAlign: 'center',
          fontWeight: '700',
        }}
      >
        {'\u1438'}
      </Text>
    </TouchableOpacity>
  );
};

export default BackButton;
