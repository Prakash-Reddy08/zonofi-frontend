import React from 'react';
import './common-button.scss';
import { TouchableOpacity, Text, View } from '../../common';
import { SpinnerLoader } from '../spinner';

interface CommonButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: string;
  spinnerStyle?: string;
  textStyle?: string;
  spinnerColor?: string;
  startIcon?: string;
  endIcon?: string;
  spinnerSize?: number;
}

export const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  disabled = false,
  loading = false,
  buttonStyle = '',
  spinnerStyle = '',
  textStyle = '',
  spinnerColor = '',
  startIcon,
  endIcon,
  spinnerSize = 24,
}) => {
  return (
    <TouchableOpacity
      className={`button-view ${buttonStyle}`}
      onPress={onPress}
      disabled={disabled}
    >
      {loading ? (
        <SpinnerLoader
          className={`button-item-view ${spinnerStyle}`}
          color={spinnerColor}
          size={spinnerSize}
        />
      ) : (
        <View className="button-item-view">
          {startIcon && <img src={startIcon} alt="" />}
          <Text className={`button-view-text font-semibold ${textStyle}`}>
            {text}
          </Text>
          {endIcon && <img src={endIcon} alt="" />}
        </View>
      )}
    </TouchableOpacity>
  );
};
