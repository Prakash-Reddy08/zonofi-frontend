import { SVGS } from '@zonofi/commerce-design-system';
import { Button, colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface LedgerEmptyElementProps {
  setOpenModal: (state: boolean) => void;
}

export const LedgerEmptyElement: React.FC<LedgerEmptyElementProps> = ({
  setOpenModal,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <img src={SVGS.Customer} height={60} style={{ alignSelf: 'center' }} />
        <Text style={styles.text}>Please select the customer</Text>
        <Button
          text="Select"
          variant="plain"
          style={styles.button}
          textStyle={styles.buttonText}
          onPress={() => setOpenModal(true)}
        />
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    height: '80%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContainer: {
    height: '20%',
    justifyContent: 'space-between',
  },
  text: {
    ...fontConfig.default.regular,
    color: colors.manatee.color,
    fontSize: 20,
    lineHeight: 24,
  },
  button: {
    backgroundColor: colors.emerald.color,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '4%',
    width: '50%',
    alignSelf: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    fontSize: 12,
    color: colors.white.color,
  },
});

export default LedgerEmptyElement;
