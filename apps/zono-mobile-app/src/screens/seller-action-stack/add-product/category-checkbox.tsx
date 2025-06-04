import {
  AddProductCategory,
  colors,
  globalStyles,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SelectCategoryItem } from './type';

interface Props {
  item: SelectCategoryItem;
  selectedCategories: AddProductCategory[];
  onPress: (id: SelectCategoryItem) => void;
}

export const CategoryCheckboxItem: React.FC<Props> = ({
  item,
  selectedCategories,
  onPress,
}) => {
  const isSelected = !!selectedCategories.find(
    (currentCategory) => currentCategory.id === item.id
  );
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.gap16]}
      onPress={() => onPress(item)}
    >
      <View>
        {isSelected ? (
          <Icon
            name={'checkcircle'}
            type="antdesign"
            color={colors['lightTheme'].brandiesBlue}
            size={20}
          />
        ) : (
          <View
            style={[
              globalStyles.borderWidth2,
              globalStyles.borderRd100,
              {
                backgroundColor: colors['lightTheme'].transparent,
                width: 20,
                height: 20,
                borderColor: colors['lightTheme'].midGrey,
              },
            ]}
          />
        )}
      </View>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );
};
