import React from 'react';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface SchemesFloatingNavProps {
  isEmpty: boolean;
  openProducts: () => void;
}

export const SchemesFloatingNav: React.FC<SchemesFloatingNavProps> = ({
  openProducts,
  isEmpty,
}) => {
  return isEmpty ? (
    <View style={[styles.positionCenter, styles.container]}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>{Strings.NO_PRODUCT_SELECTED}</Text>
      </View>
      <TouchableOpacity style={styles.outerCircle} onPress={openProducts}>
        <View style={styles.middleCircle}>
          <View style={styles.innerCircle}>
            <Icon
              type="feather"
              name="plus"
              color={colors.white.color}
              size={40}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  ) : (
    <TouchableOpacity
      style={[styles.innerCircle, styles.positionRight]}
      onPress={openProducts}
    >
      <Icon type="feather" name="plus" color={colors.white.color} size={40} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  textContainer: {
    backgroundColor: colors.manatee.opacity10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '5%',
    paddingHorizontal: '5%',
    marginVertical: '1%',
  },
  text: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  outerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: colors.raisinBlack.color,
  },
  middleCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 78,
    height: 78,
    borderRadius: 36,
    backgroundColor: colors.darkCharcoal.opacity67,
  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.burntSienna.color,
  },
  positionRight: { position: 'absolute', right: 30, bottom: 30 },
  positionCenter: { position: 'absolute', right: 45, bottom: 30, left: 45 },
});

export default SchemesFloatingNav;
