import { InputItem } from '@zonofi/seller-rtk-store';
import React from 'react';
import { FilterCheckBoxItem } from './filter-list-checkbox-item';
import { FilterRadioButtonItem } from './filter-list-radio-button-item';

interface FilterItemProps {
  multiSelect: boolean;
  item: InputItem;
  onPress: (id: string | number) => void;
  icon?: (value: string) => JSX.Element;
}

export const FilterItem: React.FC<FilterItemProps> = ({
  item,
  multiSelect,
  onPress,
  icon,
}) => {
  return multiSelect ? (
    <FilterCheckBoxItem item={item} onPress={onPress} icon={icon} />
  ) : (
    <FilterRadioButtonItem item={item} onPress={onPress} />
  );
};
