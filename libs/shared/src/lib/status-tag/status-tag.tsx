import React from 'react';
import { fontConfig } from '../fonts/fonts';
import Popup from 'reactjs-popup';
import './status-tag.scss';

interface StatusTagProps {
  mainText: string;
  background: string;
  color: string;
}

export const StatusTag: React.FC<StatusTagProps> = ({
  mainText,
  background,
  color,
}) => {
  return (
    <div
      style={{
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 3,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        height: 17,
      }}
    >
      <span
        style={{
          color: color,
          fontSize: 12,
          lineHeight: 25,
          ...fontConfig.default.regular,
        }}
      >
        {mainText}
      </span>
    </div>
  );
};

enum ProductSegmentMetric {
  NON_MOVING = 'Non Moving',
  NEW_LAUNCH = 'New Launch',
  SLOW_MOVING = 'Slow Moving',
  FAST_MOVING = 'Fast Moving',
  TOP_GROSSING = 'Top Grossing',
}

// const getProductSegmentColorGradient = (
//   metric: ProductSegmentMetric
// ): [string, string] => {
//   switch (metric) {
//     case ProductSegmentMetric.FAST_MOVING:
//       return ['#AA4B4B', '#793232'];
//     case ProductSegmentMetric.NEW_LAUNCH:
//       return ['#527A5F', '#47855C'];
//     case ProductSegmentMetric.NON_MOVING:
//       return ['#7A7452', '#857A47'];
//     case ProductSegmentMetric.SLOW_MOVING:
//       return ['#527A7A', '#478585'];
//     case ProductSegmentMetric.TOP_GROSSING:
//       return ['#7A5F52', '#855C47'];
//     default:
//       return ['#default1', '#default2'];
//   }
// };

const getProductSegmentStyle = (
  metric: ProductSegmentMetric
): { background: string; color: string; emoji: string } => {
  switch (metric) {
    case ProductSegmentMetric.FAST_MOVING:
      return { background: '#F0A997', color: '#000', emoji: '⚡' };
    case ProductSegmentMetric.NEW_LAUNCH:
      return { background: '#A3E2C8', color: '#000', emoji: '🚀' };
    case ProductSegmentMetric.TOP_GROSSING:
      return { background: '#CEABFF', color: '#000', emoji: '🏆' };
    case ProductSegmentMetric.NON_MOVING:
      return { background: '#D9D9D9', color: '#000', emoji: '⏸️' };
    case ProductSegmentMetric.SLOW_MOVING:
      return { background: '#91BEFF', color: '#000', emoji: '😴' };
    default:
      return { background: '#E0E0E0', color: '#000', emoji: '' };
  }
};

export const SegmentTag: React.FC<{
  mainText: ProductSegmentMetric;
  style?: React.CSSProperties;
}> = ({ mainText, style }) => {
  // const backGrounds = getProductSegmentColorGradient(mainText);
  // const gradientOne = backGrounds[0];
  // const gradientTwo = backGrounds[1];
  const { background, color, emoji } = getProductSegmentStyle(mainText);

  return (
    <div
      className="product-segment-tag"
      // style={{
      //   backgroundImage: `linear-gradient(90deg, ${gradientOne} 5.66%, ${gradientTwo} 93.86%)`,
      // }}
      style={{ backgroundColor: background, ...style }}
    >
      <div
        style={{
          color,
          fontSize: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          width: 'max-content',
          ...fontConfig.default.regular,
        }}
        // className="font-primary"
      >
        <span>{emoji}</span>
        <span>{mainText}</span>
      </div>
    </div>
  );
};

export const SegmentTagsPopup: React.FC<{
  tags: { segmentName: ProductSegmentMetric; segmentId: string }[];
}> = ({ tags }) => {
  return (
    <Popup
      trigger={
        <div
          className="more-chip-tags-count font-primary"
          style={{ zIndex: 99999999 }}
        >
          {`+ ${tags.length}`}
        </div>
      }
      on={['hover']}
      closeOnEscape
      arrow={false}
      position="bottom left"
    >
      <div
        className="more-chip-tags-popup"
        style={{ width: 'auto', minWidth: '80px' }}
      >
        {tags.map((tag, index) => (
          <SegmentTag key={index} mainText={tag.segmentName} />
        ))}
      </div>
    </Popup>
  );
};
