import React, { useEffect, useLayoutEffect, useRef } from 'react';

export interface CustomSVGProps {
  svg: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  colors: { fill?: string; stroke?: string };
  height?: string | number;
  width?: string | number;
}

export const CustomSvg: React.FC<CustomSVGProps> = ({
  svg: ZONOSVG,
  colors,
  height,
  width,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svgElement = svgRef.current;
    if (svgElement) {
      var box = svgElement.getAttribute('viewBox')!;
      const viewBox = box.split(/\s+|,/);
      const viewBoxWidth = viewBox[2];
      const viewBoxHeight = viewBox[3];
      if (width === undefined) {
        svgElement.setAttribute('width', viewBoxWidth);
      }
      if (height === undefined) {
        svgElement.setAttribute('height', viewBoxHeight);
      }
    }
    if (svgElement && colors?.fill) {
      const svgElements = svgElement.querySelectorAll(
        'path, circle, rect, polygon'
      );
      svgElements.forEach((element) => {
        if (colors?.fill) element.setAttribute('fill', colors?.fill);
      });
    }
  }, [colors, width, height]);

  if (!ZONOSVG) {
    return null;
  }
  return <ZONOSVG ref={svgRef} width={width} height={height} />;
};
