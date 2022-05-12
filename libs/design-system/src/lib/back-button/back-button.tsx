import React from 'react';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../colors/colors';
import { useNavigate } from 'react-router-dom';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { isWeb } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface BackButtonProps {
  navigation?: any;
}

export const BackButton: React.FC<BackButtonProps> = ({ navigation }) => {
  
  const GoBack = () => {
    const navigate = useNavigate();
    navigate(-1);
  };

  return (
    <TouchableOpacity
      style={styles.buttonStyle}
      onPress={() => (isWeb() ? GoBack() : navigation.goBack())}
    >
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
