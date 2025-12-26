import React from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import { ListFilterKey, ListFilterOption } from '@zonofi/zono-money-store';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { iconMap } from './filter-icon-map';
import { PromotionTypes } from '../../constants';
import { SVGS } from '../../assets';

interface ListFilterItemProps {
  filterKey: ListFilterKey;
  data: ListFilterOption;
  onItemPress: (id: string) => void;
}

export const ListFilterItem: React.FC<ListFilterItemProps> = ({
  filterKey,
  data,
  onItemPress,
}) => {
  return (
    <View className="filter-modal__list-group">
      <Text className="filter-modal__list-title font-semibold">
        {filterKey}
      </Text>
      <View className="filter-modal__list-options">
        {data?.values?.map((item) => {
          const icon = iconMap[item.id as PromotionTypes];

          return (
            <TouchableOpacity
              key={item.id}
              className="filter-modal__sort-option-view"
              onPress={() => onItemPress(item.id)}
            >
              {data.multiSelect ? (
                <img
                  src={item.selected ? SVGS.CheckboxBlack : SVGS.UncheckedBox}
                />
              ) : item.selected ? (
                <RadioButtonCheckedOutlinedIcon className="filter-radio-checked" />
              ) : (
                <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
              )}
              {icon && <img src={icon} />}
              <Text
                className={`filter-modal__list-option-text font-medium ${
                  item.selected ? 'selected-value' : ''
                }`}
              >
                {item?.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
