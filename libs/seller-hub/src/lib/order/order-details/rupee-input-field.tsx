import React from 'react';
import './order-details.scss';
import { View, Text } from '../../common';

interface RupeeInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onInputBlur?: () => void;
  inputWidth?: number;
  inputColor?: string;
}

export const RupeeInputField: React.FC<RupeeInputFieldProps> = ({
  value,
  onChange,
  placeholder = '',
  onInputBlur,
  inputWidth = 50,
  inputColor = '#000000',
}) => {
  return (
    <View className="rupee-input-container">
      <Text
        className="rupee-input-container-text font-medium"
        style={{ color: inputColor }}
      >
        {'₹'}
      </Text>
      <input
        type="number"
        className="rupee-input-view font-medium"
        style={{ width: inputWidth, color: inputColor }}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onInputBlur}
      />
    </View>
  );
};
