import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../styles';
import { Text } from 'react-native';
import { Strings } from '../../constants';
import { isIos } from '@zonofi/common';

interface UploadInvoiceButtonProps {
  isDisable: boolean;
  isLoading: boolean;
  onPress: () => void;
}

export const UploadInvoiceButton: React.FC<UploadInvoiceButtonProps> = ({
  isDisable,
  onPress,
  isLoading,
}) => {
  return (
    <TouchableOpacity
      disabled={isDisable || isLoading}
      onPress={onPress}
      style={[
        globalStyles.pV16,
        isIos() ? globalStyles.mB0 : globalStyles.mB12,
        globalStyles.mH16,
        globalStyles.borderRd12,
        {
          backgroundColor: isDisable
            ? colors['lightTheme'].ashGray
            : colors['lightTheme'].black,
        },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator color={colors['lightTheme'].white} />
      ) : (
        <Text
          style={[
            globalStyles.textAlignCenter,
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].white },
          ]}
        >
          {Strings.UPLOAD_INVOICE}
        </Text>
      )}
    </TouchableOpacity>
  );
};
