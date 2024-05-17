import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Category } from '@zonofi/seller-rtk-store';
import React from 'react';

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
        globalStyles.pH18,
        globalStyles.pV6,
        globalStyles.mV8,
        hasSubCategories && globalStyles.pR8,
        hasSubCategories && globalStyles.pV4,
        {
          backgroundColor: isSelected
            ? colors['lightTheme'].black
            : colors['lightTheme'].background,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: colors['lightTheme'].textPrimaryGrey,
        },
        chipStyles,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceAr]}>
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
        <Text>
          {hasSubCategories && (
            <Icon
              type="material"
              name="keyboard-arrow-right"
              size={24}
              color={colors['lightTheme'].darkGrey}
            />
          )}
        </Text>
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
