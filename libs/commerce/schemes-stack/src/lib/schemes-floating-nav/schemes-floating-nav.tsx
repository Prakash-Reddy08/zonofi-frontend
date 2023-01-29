import React from 'react';
import { FloatingAction } from 'react-native-floating-action';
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
    <View style={styles.container}>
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
    <View style={styles.floatingContainer}>
      <TouchableOpacity
        style={styles.innerfloatingCircle}
        onPress={openProducts}
      >
        <Icon type="feather" name="plus" color={colors.white.color} size={40} />
      </TouchableOpacity>
    </View>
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
    paddingVertical: '6vh',
    paddingHorizontal: '5%',
    marginVertical: '0.5vh',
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
  floatingContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  innerfloatingCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.venetianRed.color,
    alignSelf: 'flex-end',
    bottom: 50,
    right: 30,
  },
});

export default SchemesFloatingNav;
