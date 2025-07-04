import React from 'react';
import { View, Text } from '../../common';
import './rupee-input-field.scss';

interface RupeeInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onInputBlur?: () => void;
  inputWidth?: number;
}

export const RupeeInputField: React.FC<RupeeInputFieldProps> = ({
  value,
  onChange,
  placeholder = 'Enter',
  onInputBlur,
  inputWidth = 50,
}) => {
  return (
    <View className="rupee-input-container">
      <Text className="rupee-input-container-text font-medium">{'₹'}</Text>
      <input
        type="text"
        className="rupee-input-view font-medium"
        style={{ width: inputWidth }}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onInputBlur}
        inputMode="numeric"
      />
    </View>
  );
};
