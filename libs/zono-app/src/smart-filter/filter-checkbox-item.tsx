import { InputItem } from '@zonofi/seller-rtk-store';
import { CheckBoxItem } from '../common';

interface FilterCheckBoxItemProps {
  item: InputItem;
  onPress: (id: string) => void;
  icon?: (value: string) => JSX.Element;
}

export const FilterCheckBoxItem: React.FC<FilterCheckBoxItemProps> = ({
  item,
  onPress,
  icon,
}) => {
  return (
    <CheckBoxItem
      key={item.id}
      text={item.value}
      isSelected={item.selected}
      onPress={() => onPress(item.id)}
      icon={icon}
    />
  );
};
