import { InputItem } from '@zonofi/seller-rtk-store';
import React from 'react';
import { RadioButtonItem } from '../common';

interface FilterRadioButtonItemProps {
  item: InputItem;
  onPress: (id: string) => void;
}

export const FilterRadioButtonItem: React.FC<FilterRadioButtonItemProps> = ({
  item,
  onPress,
}) => {
  return (
    <RadioButtonItem
      key={item.id}
      text={item.value}
      isSelected={item.selected}
      onPress={() => onPress(item.id)}
    />
  );
};
