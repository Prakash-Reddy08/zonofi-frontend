import React from 'react';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../colors/colors';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NavigationService } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface BackButtonProps {
  navigation?: any;
  marginRight?: number;
}

export const BackButton: React.FC<BackButtonProps> = ({
  navigation,
  marginRight = wp('10%'),
}) => {
  const navigateToRoute = () => {
    if (navigation) {
      NavigationService.navigate(navigation);
    } else {
      NavigationService.goBack();
    }
  };
  return (
    <TouchableOpacity
      style={[styles.buttonStyle, { marginRight }]}
      onPress={navigateToRoute}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
});
