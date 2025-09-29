import { ProductSegment, ProductSegmentMetric } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Tag, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';
import { hash } from '@zonofi/common';

interface SegmentTagListProps {
  items: ProductSegment[];
}

const SegmentsDisplayMap: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '⏸️',
  [ProductSegmentMetric.NEW_LAUNCH]: '🚀',
  [ProductSegmentMetric.SLOW_MOVING]: '😴',
  [ProductSegmentMetric.FAST_MOVING]: '⚡',
  [ProductSegmentMetric.TOP_GROSSING]: '🏆',
};

export const SegmentTagList: React.FC<SegmentTagListProps> = ({ items }) => {
  const [isExpanded, setIsExpanded] = React.useState<boolean>(false);
  const remaining = items.length - 1;
  const onPress = () => setIsExpanded((prev) => !prev);

  return (
    <TouchableEvent
      disabled={remaining <= 0}
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.gap4,
        globalStyles.flexWrap,
        globalStyles.alignSelfFlexStart,
      ]}
    >
      {items.slice(0, isExpanded ? remaining + 1 : 1).map((segment, index) => {
        const backGrounds = colors['lightTheme'].segmentTagBg;
        const bgColor =
          backGrounds[hash(segment.segmentName, backGrounds.length)];

        const tagTextColors = colors['lightTheme'].segmentTagText;
        const textColor =
          tagTextColors[hash(segment.segmentName, tagTextColors.length)];

        return (
          <Tag
            key={index}
            text={`${SegmentsDisplayMap[segment.segmentName]} ${segment.segmentName}`}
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
