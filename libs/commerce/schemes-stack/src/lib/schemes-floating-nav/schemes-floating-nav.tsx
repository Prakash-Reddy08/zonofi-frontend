import React from 'react';
import { FloatingAction } from 'react-native-floating-action';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface SchemesFloatingNavProps {
  isEmpty: boolean;
  navigateToProducts: () => void;
}

export const SchemesFloatingNav: React.FC<SchemesFloatingNavProps> = ({
  navigateToProducts,
  isEmpty,
}) => {
  return isEmpty ? (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.container}>{Strings.NO_PRODUCT_SELECTED}</Text>
      </View>
      <TouchableOpacity style={styles.outerCircle} onPress={navigateToProducts}>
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
    <FloatingAction
      color={colors.venetianRed.color}
      iconWidth={20}
      overlayColor={colors.charlestonGreen.color}
      onPressMain={navigateToProducts}
      iconHeight={20}
      position="right"
    />
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '50%',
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
});

export default SchemesFloatingNav;
