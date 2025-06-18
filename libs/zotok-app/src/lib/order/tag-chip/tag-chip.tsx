import React from 'react';
import './tag-chip.scss';
import { View, Text } from '../../common';
import { SVGS } from '../../assets';

interface TagChipProps {
  tagName: string;
}

export const TagChip: React.FC<TagChipProps> = ({ tagName = '' }) => {
  return (
    <View className="tag-chip-card" flexDirection="row">
      <img src={SVGS.TagIcon} />
      <Text className="tag-chip-card-text font-regular">{tagName}</Text>
    </View>
  );
};
