import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Category } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Text } from '../common';

interface CategoryChipProps {
  filterText: string;
  handleChipPress?: () => void;
  isSelected?: boolean;
  showClear?: boolean;
  handleChipRemove?: (item: any) => void;
  item?: Category[];
  chipStyles?: StyleProp<ViewStyle>;
  hasSubCategories: boolean;
}

const CategoryChip: React.FC<CategoryChipProps> = ({
  filterText,
  handleChipPress,
  isSelected,
  showClear,
  handleChipRemove,
  item,
  chipStyles,
  hasSubCategories,
}) => {
  return (
    <TouchableOpacity
      onPress={handleChipPress}
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.mH4,
        globalStyles.pH14,
        globalStyles.pV5,
        globalStyles.mV8,
        filterText?.toLowerCase() === 'all' && globalStyles.pH20,
        hasSubCategories && globalStyles.pR4,
        {
          backgroundColor: isSelected
            ? colors['lightTheme'].black
            : colors['lightTheme'].background,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: colors['lightTheme'].darkGrey,
        },
        chipStyles,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            {
              color: isSelected
                ? colors['lightTheme'].white
                : colors['lightTheme'].darkGrey,
            },
            globalStyles.ttHovesDemiBold14,
            showClear && globalStyles.pR8,
          ]}
        >
          {filterText}
        </Text>
        {hasSubCategories && (
          <Icon
            type="material"
            name="keyboard-arrow-right"
            size={24}
            color={colors['lightTheme'].darkGrey}
          />
        )}
      </View>
      {showClear && (
        <TouchableOpacity onPress={() => handleChipRemove?.(item)}>
          <Icon
            type="entypo"
            name="circle-with-cross"
            size={20}
            color={colors['lightTheme'].white}
            onPress={() => handleChipRemove?.(item)}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default CategoryChip;
