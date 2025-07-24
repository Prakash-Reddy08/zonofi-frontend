import React from 'react';
import { View, Text, TouchableOpacity } from '../../common';
import { ListFilterKey, ListFilterOption } from '@zonofi/zono-money-store';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import RadioButtonUncheckedOutlinedIcon from '@mui/icons-material/RadioButtonUncheckedOutlined';
import RadioButtonCheckedOutlinedIcon from '@mui/icons-material/RadioButtonCheckedOutlined';
import { iconMap } from './filter-icon-map';
import { PromotionTypes } from '../../constants';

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
                item.selected ? (
                  <CheckBoxIcon className="filter-radio-checked" />
                ) : (
                  <CheckBoxOutlineBlankIcon className="filter-radio-unchecked" />
                )
              ) : item.selected ? (
                <RadioButtonCheckedOutlinedIcon className="filter-radio-checked" />
              ) : (
                <RadioButtonUncheckedOutlinedIcon className="filter-radio-unchecked" />
              )}
              {icon && <img src={icon} />}
              <Text
                className={`filter-modal__list-option-text font-semibold ${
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
