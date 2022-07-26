import { colors, Button } from '@zonofi/field-collection-design-system';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ButtonStackProps {
  primaryText: string;
  onPressPrimary: () => void;
  secondaryText: string;
  onPressSecondary: () => void;
}

export const ButtonStack: React.FC<ButtonStackProps> = ({
  primaryText,
  onPressPrimary,
  secondaryText,
  onPressSecondary,
}) => {
  return (
    <View style={styles.container}>
      <Button
        text={primaryText}
        onPress={onPressPrimary}
        variant={'gradient'}
        style={styles.buttonStyle}
      />
      <Button
        text={secondaryText}
        onPress={onPressSecondary}
        variant={'plain'}
        style={[styles.buttonStyle, styles.buttonColor]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkTintedGrey.color,
    paddingVertical: hp(1),
    paddingHorizontal: wp(5),
    justifyContent: 'space-between',
    marginBottom: -wp(3),
  },
  buttonStyle: {
    marginVertical: hp(1),
    paddingVertical: hp(2),
    borderRadius: 10,
  },
  buttonColor: { backgroundColor: colors.charlestonGrey.color },
});
