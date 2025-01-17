import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, TouchableEvent } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../constants';
import { TrackEventType } from '@zonofi/seller-rtk-store';

interface CancelOrderButtonProps {
  onShowCancelOrder: () => void;
}

export const CancelOrderButton: React.FC<CancelOrderButtonProps> = ({
  onShowCancelOrder,
}) => (
  <TouchableEvent
    onPress={onShowCancelOrder}
    eventType={TrackEventType.CLICKS_ON_ORDER_CANCEL}
    style={styles.button}
  >
    <Text style={styles.buttonText}>{Strings.CANCEL_ORDER}</Text>
  </TouchableEvent>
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
