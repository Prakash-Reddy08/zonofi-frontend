import React, { CSSProperties } from 'react';
import './common-button.scss';
import { TouchableOpacity, Text } from '../../common';
import { SpinnerLoader } from '../spinner';

interface CommonButtonProps {
  text: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  buttonStyle?: string;
  spinnerStyle?: string;
  color?: string;
}

export const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  disabled = false,
  loading = false,
  buttonStyle = '',
  spinnerStyle = '',
  color = '',
}) => {
  return (
    <TouchableOpacity
      className={`button-view ${buttonStyle}`}
      onPress={onPress}
      disabled={disabled}
    >
      {loading ? (
        <SpinnerLoader className={spinnerStyle} color={color} />
      ) : (
        <Text className="button-view-text font-semibold">{text}</Text>
      )}
    </TouchableOpacity>
  );
};
