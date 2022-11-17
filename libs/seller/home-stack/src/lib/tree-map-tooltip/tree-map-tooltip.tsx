import {
  Group,
  rect,
  RoundedRect,
  rrect,
  Shadow,
  useValue,
  Text as SkiaText,
  SkFont,
  SkiaMutableValue,
} from '@shopify/react-native-skia';
import React from 'react';

interface TreemapTooltipProps {
  tooltipWidth: number;
  tooltipHeight: number;
  primaryFont: SkFont;
  secondaryFont: SkFont;
  primaryFontHeight: number;
  secondaryFontHeight?: number;
  primaryText: string;
  secondaryText: string;
  primaryTextWidth: number;
  secondaryTextWidth: number;
  opacity: number;
  color: string;
  transform: SkiaMutableValue<
    (
      | {
          translateX: number;
          translateY?: undefined;
        }
      | {
          translateY: number;
          translateX?: undefined;
        }
    )[]
  >;
}
export const TreemapTooltip: React.FC<TreemapTooltipProps> = ({
  tooltipHeight,
  tooltipWidth,
  primaryFont,
  primaryFontHeight,
  primaryText,
  primaryTextWidth,
  secondaryFont,
  secondaryText,
  secondaryTextWidth,
  color,
  opacity,
  transform,
}) => {
  return (
    <Group transform={transform} opacity={opacity} style="fill" color={color}>
      <RoundedRect
        x={0}
        y={0}
        rect={rrect(rect(0, 0, tooltipWidth, tooltipHeight), 10, 10)}
      >
        <Shadow dx={1} dy={1} blur={5} color="white" />
        <Shadow dx={-1} dy={-1} blur={5} color={color} />
      </RoundedRect>
      <SkiaText
        font={primaryFont}
        x={tooltipWidth / 2 - primaryTextWidth / 3}
        y={tooltipHeight / 2}
        text={primaryText}
        color="white"
        opacity={opacity}
      />
      <SkiaText
        font={secondaryFont}
        x={tooltipWidth / 2 - secondaryTextWidth / 2 - primaryTextWidth / 9}
        y={tooltipHeight / 2 + primaryFontHeight + 5}
        text={secondaryText}
        color="white"
        opacity={opacity}
      />
    </Group>
  );
};
