import React from 'react';
import './tag-chip.scss';
import { View, Text } from '../../common';
import { SVGS } from '../../assets';

interface TagChipProps {
  tagName: string;
  needTagIcon?: boolean;
  colorIndex?: number;
  isGrayChip?: boolean;
}

export const TagChip: React.FC<TagChipProps> = ({
  tagName,
  needTagIcon = true,
  colorIndex = 0,
  isGrayChip = false,
}) => {
  const containerClass = isGrayChip
    ? `tag-chip-card bg-gray-tag`
    : `tag-chip-card bg-color-${colorIndex + 1} border-color-${colorIndex + 1}`;

  const textClass = isGrayChip
    ? `tag-chip-card-text font-regular text-gray-tag `
    : `tag-chip-card-text font-regular text-color-${colorIndex + 1}`;

  return (
    <View className={containerClass}>
      {needTagIcon && <img src={SVGS.TagIcon} alt="tag" />}
      <Text className={textClass}>{tagName}</Text>
    </View>
  );
};
