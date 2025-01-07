import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';

interface CancelOrderButtonProps {
  onShowCancelOrder: () => void;
}

export const CancelOrderButton: React.FC<CancelOrderButtonProps> = ({
  onShowCancelOrder,
}) => (
  <TouchableOpacity onPress={onShowCancelOrder} style={styles.button}>
    <Text style={styles.buttonText}>{Strings.CANCEL_ORDER}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    ...globalStyles.alignItemsCenter,
    ...globalStyles.borderRd12,
    ...globalStyles.pV14,
    ...globalStyles.pH16,
    ...globalStyles.flex1,
    backgroundColor: colors.lightTheme.red70Opacity,
  },
  buttonText: {
    ...globalStyles.ttHovesDemiBold16,
    color: colors.lightTheme.white,
  },
});
