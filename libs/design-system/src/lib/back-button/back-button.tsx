import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../colors/colors';
import { IconButton } from 'react-native-paper';
import { useNavigate } from 'react-router-dom';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

/* eslint-disable-next-line */
export interface BackButtonProps {}

export const BackButton: React.FC<BackButtonProps> = ({}) => {
  const navigate = useNavigate();
  const goBack = () => navigate(-1);

  return (
    <TouchableOpacity style={styles.buttonStyle} onPress={() => goBack()}>
      <Icon name="chevron-left" color={colors.zonoWhite.color} size={30} />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: colors.zonoBlack.color,
    borderColor: colors.backButtonBorder.color,
    height: 30,
    width: 30,
    borderRadius: 20,
    marginRight: wp('10%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
