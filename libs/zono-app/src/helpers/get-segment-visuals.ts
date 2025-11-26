import { ProductSegmentMetric } from '@zonofi/seller-rtk-store';

export const SegmentsDisplayMap: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '⏸️',
  [ProductSegmentMetric.NEW_LAUNCH]: '🚀',
  [ProductSegmentMetric.SLOW_MOVING]: '😴',
  [ProductSegmentMetric.FAST_MOVING]: '⚡',
  [ProductSegmentMetric.TOP_GROSSING]: '🏆',
};

// background colors per segment
export const SegmentBgColors: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '#d9d9d9',
  [ProductSegmentMetric.NEW_LAUNCH]: '#a3e2c8',
  [ProductSegmentMetric.SLOW_MOVING]: '#91beff',
  [ProductSegmentMetric.FAST_MOVING]: '#f0a997',
  [ProductSegmentMetric.TOP_GROSSING]: '#ceabff',
};

// text colors per segment
export const SegmentTextColors: Record<ProductSegmentMetric, string> = {
  [ProductSegmentMetric.NON_MOVING]: '#132c45',
  [ProductSegmentMetric.NEW_LAUNCH]: '#135439',
  [ProductSegmentMetric.SLOW_MOVING]: '#002e73',
  [ProductSegmentMetric.FAST_MOVING]: '#631805',
  [ProductSegmentMetric.TOP_GROSSING]: '#3f1b73',
};
