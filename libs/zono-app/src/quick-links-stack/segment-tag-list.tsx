import { ProductSegment, ProductSegmentMetric } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Tag, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';
import {
  SegmentBgColors,
  SegmentsDisplayMap,
  SegmentTextColors,
} from '../helpers';

interface SegmentTagListProps {
  items: ProductSegment[];
}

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
