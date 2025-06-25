import React from 'react';
import './order-details.scss';
import { View, Text } from '../../common';

interface RupeeInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onInputBlur?: () => void;
}

export const RupeeInputField: React.FC<RupeeInputFieldProps> = ({
  value,
  onChange,
  placeholder = 'Enter',
  onInputBlur,
}) => {
  return (
    <View className="rupee-input-container">
      <Text className="rupee-input-container-text font-semibold">{'₹'}</Text>
      <input
        type="text"
        className="rupee-input-view font-semibold"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onInputBlur}
      />
    </View>
  );
};
