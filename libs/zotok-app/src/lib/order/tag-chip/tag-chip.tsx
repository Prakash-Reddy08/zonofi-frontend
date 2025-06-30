import React from 'react';
import './tag-chip.scss';
import { View, Text } from '../../common';
import { SVGS } from '../../assets';

interface TagChipProps {
  tagName: string;
  needTagIcon?: boolean;
  backgroundColor?: string;
  tagTextColor?: string;
  borderColor?: string;
}

export const TagChip: React.FC<TagChipProps> = ({
  tagName = '',
  needTagIcon = true,
  backgroundColor,
  tagTextColor,
  borderColor = '#bfbfbf',
}) => {
  const containerClass = [
    'tag-chip-card',
    backgroundColor ? `bg-${backgroundColor}` : '',
    borderColor ? `border-${borderColor}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const textClass = [
    'tag-chip-card-text font-regular',
    tagTextColor ? `text-${tagTextColor}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <View className={containerClass}>
      {needTagIcon && <img src={SVGS.TagIcon} />}
      <Text className={textClass}>{tagName}</Text>
    </View>
  );
};
