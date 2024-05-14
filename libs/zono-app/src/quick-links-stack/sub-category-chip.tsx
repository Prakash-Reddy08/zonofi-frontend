import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Category } from '@zonofi/seller-rtk-store';
import CategoryChip from './category-chip';
import React from 'react';

interface SubCategoryChipsProps {
  handleRightChipClick?: (item: any) => void;
  handleLeftChipRemove?: (item: any) => void;
  leftChips?: Category[];
  rightChips?: Category[];
}

const SubCategoryChips: React.FC<SubCategoryChipsProps> = ({
  handleRightChipClick,
  handleLeftChipRemove,
  leftChips,
  rightChips,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      {leftChips?.map((i, index) => (
        <CategoryChip
          filterText={i?.categoryName}
          isSelected={i?.selected}
          handleChipPress={() => null}
          handleChipRemove={() => handleLeftChipRemove?.(index)}
          showClear={true}
          chipStyles={{ opacity: index === 0 ? 1 : 0.6 }}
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
          isSelected={i?.selected}
          handleChipPress={() => handleRightChipClick?.(i)}
        />
      ))}
    </View>
  );
};

export default SubCategoryChips;
