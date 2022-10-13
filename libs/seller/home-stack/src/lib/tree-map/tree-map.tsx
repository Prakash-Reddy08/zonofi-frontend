import {
  Canvas,
  Group,
  ImageSVG,
  Rect,
  Text as SkiaText,
  useFont,
  useSVG,
  useTouchHandler,
  useValue,
} from '@shopify/react-native-skia';
import React from 'react';
import { View } from 'react-native';
import * as d3 from 'd3';
import _ from 'lodash';
import { TreemapTooltip } from '../tree-map-tooltip/tree-map-tooltip';

interface TreemapProps {
  data: { name: string; children: any[] };
  tooltipHeight: number;
  tooltipWidth: number;
  canvasHeight: number;
  canvasWidth: number;
  primaryColors: string[];
  secondaryColors: string[];
}

interface NodeData {
  x0: any;
  y0: any;
  x1: any;
  y1: any;
  invoices: string;
  amount: any;
  routeName: any;
}
export const Treemap: React.FC<TreemapProps> = ({
  data,
  canvasHeight,
  canvasWidth,
  tooltipHeight,
  tooltipWidth,
  primaryColors,
  secondaryColors,
}) => {
  const font = useFont(require('../../FiraSans-SemiBold.ttf'), 12);
  const font_light = useFont(require('../../FiraSans-Light.ttf'), 12);
  const font_light_17 = useFont(require('../../FiraSans-Light.ttf'), 17);
  const route_svg = useSVG(require('../../route_icon.svg'));
  const transform = useValue([{ translateX: 0 }, { translateY: 0 }]);
  const [opacity, setOpacity] = React.useState(0);
  const [tooltipConfig, setTooltipConfig] = React.useState({
    color: 'white',
    invoice: '',
    amount: '',
    xflip: false,
    yflip: false,
  });

  const root = d3
    .hierarchy(data)
    .sum((d: any) => d.dueAmount)
    .sort((a: any, b: any) => b.dueAmount - a.dueAmount);

  const treemapRoot = d3
    .treemap()
    .size([canvasWidth, canvasHeight])
    .tile(d3.treemapResquarify)
    .padding(3)(root);

  const nodeCoordsAndData = treemapRoot.leaves().map((leave: any) => {
    return {
      x0: leave.x0,
      y0: leave.y0,
      x1: leave.x1,
      y1: leave.y1,
      invoices: `${leave.data.noOfDueInvoices} Invoices`,
      amount: leave.data.dueAmount.toString(),
      routeName: leave.data.routeName,
    };
  });

  const colorScale = d3.scaleOrdinal(
    d3.schemeCategory10.map((val: any, index: number) => primaryColors[index])
  );

  const colorScaleUpper = d3.scaleOrdinal(
    d3.schemeCategory10.map((val: any, index: number) => secondaryColors[index])
  );

  const updateTooltipConfig = React.useCallback(
    (object: any, xflip: boolean, yflip: boolean) =>
      setTooltipConfig({
        amount: object?.amount,
        invoice: object?.invoices,
        color: colorScaleUpper(object?.routeName),
        xflip: xflip,
        yflip: yflip,
      }),
    [tooltipConfig]
  );

  const findNodeDataFromTooltipCoords = (x: number, y: number) => {
    return nodeCoordsAndData.find(
      (value: {
        x0: number;
        x1: number | undefined;
        y0: number;
        y1: number | undefined;
      }) => _.inRange(x, value.x0, value.x1) && _.inRange(y, value.y0, value.y1)
    );
  };

  const flipTooltipOnXandY = (nodeData: NodeData, x: number, y: number) => {
    const tooltipPaddedWidth = x + tooltipWidth;
    const tooltipPaddedHeight = y + tooltipHeight;
    if (
      tooltipPaddedWidth > canvasWidth &&
      tooltipPaddedHeight > canvasHeight
    ) {
      updateTooltipConfig(nodeData, true, true);
    } else if (tooltipPaddedWidth > canvasWidth) {
      updateTooltipConfig(nodeData, true, false);
    } else if (tooltipPaddedHeight > canvasHeight) {
      updateTooltipConfig(nodeData, false, true);
    } else {
      updateTooltipConfig(nodeData, false, false);
    }
  };
  const touchHandler = useTouchHandler({
    onStart: ({ x, y }) => {
      transform.current = [{ translateX: x }, { translateY: y }];
      const nodeData = findNodeDataFromTooltipCoords(x, y);
      if (!_.isUndefined(nodeData)) {
        updateTooltipConfig(nodeData, false, false);
      }
      setOpacity(1);
    },
    onActive: ({ x, y }) => {
      transform.current = [{ translateX: x }, { translateY: y }];
      const nodeData = findNodeDataFromTooltipCoords(x, y);
      if (!_.isUndefined(nodeData)) {
        flipTooltipOnXandY(nodeData, x, y);
      }
    },
    onEnd: ({ x, y }) => {
      setOpacity(0);
    },
  });

  if (!font || !font_light || !font_light_17 || !route_svg) {
    return <View />;
  }

  return (
    <Canvas
      style={{ height: canvasHeight, width: canvasWidth }}
      onTouch={touchHandler}
    >
      {treemapRoot.leaves().map((leave: any) => {
        const routeTextWidth = font.getTextWidth(leave.data.routeName);
        const fontHeight = font.getSize();
        const fontLigthHeight = font_light.getSize();
        const invoicesTextWidth = font_light.getTextWidth(
          `${leave.data.noOfDueInvoices} Invoices`
        );
        const dueAmountWidth = font_light_17.getTextWidth(
          leave.data.dueAmount.toString()
        );
        const width = leave.x1 - leave.x0;
        const height = leave.y1 - leave.y0;
        const routeTextXCoord = leave.x0 + width / 2 - routeTextWidth / 2;
        const routeTextYCoord = leave.y0 + height / 2.5 - fontHeight / 2;
        const invoicesTextXCoord = leave.x0 + width / 2 - invoicesTextWidth / 2;
        const invoicesTextYCoord = leave.y1 - height / 4 - fontLigthHeight / 4;
        const amountXCoord = leave.x0 + width / 2 - dueAmountWidth / 2;
        const amountYCoord = leave.y1 - height / 4 + fontLigthHeight + 1;
        const svgYCoordinate = leave.y0 + height / 2.5 - fontHeight - 16 - 6;
        const svgXCoordinate = leave.x0 + width / 2 - 6;
        const tooltipWidth = tooltipConfig.xflip ? -100 : 100;
        const tooltipHeight = tooltipConfig.yflip ? -100 : 100;
        return (
          <Group>
            <Rect
              key={Math.random() * 12453}
              x={leave.x0}
              y={leave.y0}
              width={width}
              height={height}
              style="fill"
              color={colorScale(leave.data.routeName)}
            />
            {routeTextWidth < width && (
              <SkiaText
                key={Math.random() * 12453}
                font={font}
                x={routeTextXCoord}
                y={routeTextYCoord}
                text={leave.data.routeName}
                color="white"
              />
            )}
            <Rect
              key={Math.random() * 12453}
              x={leave.x0}
              y={leave.y0 + height / 2}
              width={width}
              height={height / 2}
              style="fill"
              color={colorScaleUpper(leave.data.routeName)}
            />
            {invoicesTextWidth < width && dueAmountWidth < width && (
              <Group>
                <SkiaText
                  key={Math.random() * 12453}
                  font={font_light}
                  x={invoicesTextXCoord}
                  y={invoicesTextYCoord}
                  text={`${leave.data.noOfDueInvoices} Invoices`}
                  color="white"
                />
                <SkiaText
                  font={font_light_17}
                  x={amountXCoord}
                  y={amountYCoord}
                  text={leave.data.dueAmount.toString()}
                  color="white"
                />
              </Group>
            )}

            {svgYCoordinate > leave.y0 && (
              <ImageSVG
                svg={route_svg}
                x={svgXCoordinate}
                y={svgYCoordinate}
                width={12}
                height={16}
              />
            )}
            <TreemapTooltip
              color={tooltipConfig.color}
              opacity={opacity}
              primaryFont={font}
              secondaryFont={font_light_17}
              primaryFontHeight={fontHeight}
              primaryText={tooltipConfig.invoice}
              primaryTextWidth={invoicesTextWidth}
              secondaryText={tooltipConfig.amount}
              secondaryTextWidth={dueAmountWidth}
              tooltipHeight={tooltipHeight}
              tooltipWidth={tooltipWidth}
              transform={transform}
            />
          </Group>
        );
      })}
    </Canvas>
  );
};
