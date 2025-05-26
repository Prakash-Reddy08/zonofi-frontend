import { hash } from '@zonofi/common';
import { CategoryFilterItem } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Tag, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';

type CategoryProps = {
  items: CategoryFilterItem[];
  isExpandable?: boolean;
};

export const CategoryTagList: React.FC<CategoryProps> = ({
  items,
  isExpandable = false,
}) => {
  const [isExpanded, setIsExpanded] = React.useState<boolean>(false);
  const remaining = items.length - 2;
  const onPress = () => setIsExpanded((prev) => !prev);
  return (
    <TouchableEvent
      activeOpacity={0.7}
      disabled={remaining <= 0}
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.gap4,
        globalStyles.flexWrap,
      ]}
    >
      {items.slice(0, isExpanded ? remaining + 2 : 2).map((category, index) => {
        const backGrounds = colors['lightTheme'].categoryTagBg;
        const bgColor =
          backGrounds[hash(category.categoryName, backGrounds.length)];

        const tagTextColors = colors['lightTheme'].categoryTagText;
        const textColor =
          tagTextColors[hash(category.categoryName, tagTextColors.length)];

        return (
          <Tag
            key={index}
            text={category.categoryName}
            backgroundColor={bgColor}
            textColor={textColor}
            font={globalStyles.ttHovesMedium10}
          />
        );
      })}
      {!isExpanded && remaining > 0 && (
        <Tag
          key="remaining_count"
          text={`+${remaining}`}
          backgroundColor={colors['lightTheme'].snowColor}
          textColor={colors['lightTheme'].black}
          font={globalStyles.ttHovesMedium10}
        />
      )}
    </TouchableEvent>
  );
};
