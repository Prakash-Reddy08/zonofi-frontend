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
  spinnerColor?: string;
  icon?: string;
  spinnerSize?: number;
}

export const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  disabled = false,
  loading = false,
  buttonStyle = '',
  spinnerStyle = '',
  spinnerColor = '',
  icon = '',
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
          <Text className="button-view-text font-semibold">{text}</Text>
          {icon && <img src={icon} />}
        </View>
      )}
    </TouchableOpacity>
  );
};
