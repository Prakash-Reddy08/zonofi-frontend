import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';

interface AddOrderButtonProps {
  openProducts: () => void;
}
export const AddOrderButton: React.FC<AddOrderButtonProps> = ({
  openProducts,
}) => {
  return (
    <View style={styles.container}>
      <img
        src={SVGS.cartIcon}
        alt=""
        style={{
          width: 110,
          height: 57,
        }}
      />
      <Text style={styles.regularText}>{Strings.ADD_TO_CREATE_ORDERS}</Text>
      <TouchableOpacity style={styles.button} onPress={openProducts}>
        <Text style={styles.buttonText}>{Strings.ADD}</Text>
      </TouchableOpacity>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '85vh',
  },
  regularText: {
    color: colors.manatee.color,
    fontSize: 20,
    marginTop: 5,
    ...fontConfig.default.regular,
  },
  button: {
    backgroundColor: colors.emerald.color,
    width: 184,
    height: 34,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    flexDirection: 'row',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 12,
    ...fontConfig.default.semiBold,
  },
});
