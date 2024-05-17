import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  CategoryObj,
  getSelectedChipCategory,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import CategoryChip from './category-chip';
import React from 'react';

interface SubCategoryChipsProps {
  handleRightChipClick?: (item: any) => void;
  handleLeftChipRemove?: (item: any) => void;
  leftChips?: CategoryObj[];
  rightChips?: any;
}

const SubCategoryChips: React.FC<SubCategoryChipsProps> = ({
  handleRightChipClick,
  handleLeftChipRemove,
  leftChips,
  rightChips,
}) => {
  const getSelectedCategory = useAppSelector(getSelectedChipCategory);

  const getIsSelected = (i) => {
    return (
      (i?.categoryName === 'All' &&
        rightChips?.filter((i) => i?.id === getSelectedCategory?.id).length ===
          0) ||
      getSelectedCategory?.id === i?.id
    );
  };

  console.log('rightChips', rightChips);

  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      {leftChips?.map((i, index) => (
        <CategoryChip
          filterText={i?.categoryName}
          isSelected={true}
          handleChipPress={() => null}
          handleChipRemove={() => handleLeftChipRemove?.(index)}
          showClear={true}
          chipStyles={{ opacity: index === 0 ? 1 : 0.6 }}
          hasSubCategories={false}
        />
      ))}
      <View
        style={[
          {
            height: 30,
            borderWidth: 0.5,
            borderColor: colors['lightTheme'].textSecondaryGRey,
          },
          globalStyles.mH4,
        ]}
      ></View>
      {rightChips?.map((i) => (
        <CategoryChip
          filterText={i?.categoryName}
          isSelected={getIsSelected(i)}
          handleChipPress={() => handleRightChipClick?.(i)}
          hasSubCategories={i?.childrenData?.length > 0}
        />
      ))}
    </View>
  );
};

export default SubCategoryChips;
