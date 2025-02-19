import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Text, TouchableEvent } from '../../../common';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_WIDTH } from '../../../constants';
import { getFormattedAmount } from '@zonofi/common';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
interface AcceptOrSubmitButtonProps {
  netOrderValue: string;
  isSubmitOrder?: boolean;
  onAcceptOrder: () => void;
  onSubmitOrder: () => void;
  isSuccessButtonLoading?: boolean;
  isShowNetOrderValue?: boolean;
}

export const AcceptOrSubmitButton: React.FC<AcceptOrSubmitButtonProps> = ({
  netOrderValue,
  isSubmitOrder,
  onAcceptOrder,
  onSubmitOrder,
  isSuccessButtonLoading = false,
  isShowNetOrderValue = false,
}) => (
  <LinearGradient
    colors={Object.values(colors.lightTheme.shadowGreenGradient)}
    start={{ x: 0, y: 1 }}
    end={{ x: 1, y: 1 }}
    style={styles.gradient}
  >
    <View style={styles.container}>
      {isShowNetOrderValue && (
        <View>
          <Text style={styles.netValueText}>
            {getFormattedAmount(Number(Number(netOrderValue).toFixed(2)))}
          </Text>
          <Text style={styles.netValueLabel}>{Strings.NET_ORD_VAL}</Text>
        </View>
      )}
      <TouchableEvent
        style={[styles.button, isSuccessButtonLoading && globalStyles.flex1]}
        onPress={isSubmitOrder ? onSubmitOrder : onAcceptOrder}
        disabled={isSuccessButtonLoading}
        eventType={
          isSubmitOrder
            ? TrackEventType.CLICKS_ON_ORDER_SUBMIT
            : TrackEventType.CLICKS_ON_ORDER_ACCEPT
        }
      >
        {isSuccessButtonLoading ? (
          <ActivityIndicator color={colors.lightTheme.white} />
        ) : (
          <>
            <Text style={styles.buttonText}>
              {isSubmitOrder ? Strings.SUBMIT_ORDER : Strings.ACCEPT_ORDER}
            </Text>
            <Icon type="antdesign" name="right" size={18} style={styles.icon} />
          </>
        )}
      </TouchableEvent>
    </View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  gradient: {
    maxWidth: ACTUAL_WIDTH * 0.95,
    ...globalStyles.flex1,
    ...globalStyles.alignSelfCenter,
    ...globalStyles.p12,
    ...globalStyles.borderRd12,
    ...globalStyles.pV14,
  },
  container: {
    ...globalStyles.flexRowAlCenterJcSpaceBetn,
  },
  netValueText: {
    color: colors.lightTheme.white,
    ...globalStyles.ttHovesDemiBold16,
  },
  netValueLabel: {
    color: colors.lightTheme.white,
    ...globalStyles.ttHovesRegular10,
  },
  button: {
    ...globalStyles.flexRowAlCenterJcCenter,
  },
  buttonText: {
    color: colors.lightTheme.white,
    ...globalStyles.ttHovesDemiBold16,
  },
  icon: {
    color: colors.lightTheme.white,
    marginLeft: globalStyles.mL8.marginLeft,
  },
});
