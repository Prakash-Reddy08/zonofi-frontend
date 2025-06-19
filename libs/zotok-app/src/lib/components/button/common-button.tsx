import React, { CSSProperties } from 'react';
import './common-button.scss';
import { TouchableOpacity, Text } from '../../common';
import { SpinnerLoader } from '../spinner';

interface CommonButtonProps {
  text: string;
  onPress: () => void;
  buttonStyle?: CSSProperties;
  textStyle?: CSSProperties;
  disabled?: boolean;
  loading?: boolean;
  spinnerStyle?: string;
  color?: string;
}

export const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  buttonStyle = {},
  textStyle = {},
  disabled = false,
  loading = false,
  spinnerStyle = '',
  color = '',
}) => {
  return (
    <TouchableOpacity
      className="button-view"
      onPress={onPress}
      style={buttonStyle}
      disabled={disabled}
    >
      {loading ? (
        <SpinnerLoader className={spinnerStyle} color={color} />
      ) : (
        <Text className="button-view-text font-semibold" style={textStyle}>
          {text}
        </Text>
      )}
    </TouchableOpacity>
  );
};
