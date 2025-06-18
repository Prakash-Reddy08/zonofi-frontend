import React, { CSSProperties } from 'react';
import './common-button.scss';
import { TouchableOpacity, Text } from '../../common';

interface CommonButtonProps {
  text: string;
  onPress: () => void;
  buttonStyle?: CSSProperties;
  textStyle?: CSSProperties;
  disabled?: boolean;
}

export const CommonButton: React.FC<CommonButtonProps> = ({
  text,
  onPress,
  buttonStyle = {},
  textStyle = {},
  disabled = false,
}) => {
  return (
    <TouchableOpacity
      className="button-view"
      onPress={onPress}
      style={buttonStyle}
      disabled={disabled}
    >
      <Text className="button-view-text font-semibold" style={textStyle}>
        {text}
      </Text>
    </TouchableOpacity>
  );
};
