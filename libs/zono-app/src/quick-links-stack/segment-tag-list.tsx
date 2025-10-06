import { ProductSegment, ProductSegmentMetric } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Tag, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';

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

// background colors per segment
const SegmentBgColors: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '#d9d9d9',
  [ProductSegmentMetric.NEW_LAUNCH]: '#a3e2c8',
  [ProductSegmentMetric.SLOW_MOVING]: '#91beff',
  [ProductSegmentMetric.FAST_MOVING]: '#f0a997',
  [ProductSegmentMetric.TOP_GROSSING]: '#ceabff',
};

// text colors per segment
const SegmentTextColors: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '#132c45',
  [ProductSegmentMetric.NEW_LAUNCH]: '#135439',
  [ProductSegmentMetric.SLOW_MOVING]: '#002e73',
  [ProductSegmentMetric.FAST_MOVING]: '#631805',
  [ProductSegmentMetric.TOP_GROSSING]: '#3f1b73',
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
        const bgColor = SegmentBgColors[segment.segmentName];
        const textColor = SegmentTextColors[segment.segmentName];

        return (
          <Tag
            key={index}
            text={`${SegmentsDisplayMap[segment.segmentName]} ${
              segment.segmentName
            }`}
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
