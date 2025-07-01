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
  colorIndex,
  isGrayChip = false,
}) => {
  let containerClass = 'tag-chip-card default-chip';
  let textClass = 'tag-chip-card-text font-regular default-text';

  if (isGrayChip) {
    containerClass = 'tag-chip-card bg-gray-tag';
    textClass = 'tag-chip-card-text font-regular text-gray-tag';
  } else if (typeof colorIndex === 'number') {
    containerClass = `tag-chip-card bg-color-${colorIndex + 1} border-color-${
      colorIndex + 1
    }`;
    textClass = `tag-chip-card-text font-regular text-color-${colorIndex + 1}`;
  }

  return (
    <View className={containerClass}>
      {needTagIcon && <img src={SVGS.TagIcon} alt="tag" />}
      <Text className={textClass}>{tagName}</Text>
    </View>
  );
};
