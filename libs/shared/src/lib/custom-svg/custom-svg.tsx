import React, { useEffect, useRef } from 'react';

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

  useEffect(() => {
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
      const pathElements = svgElement.querySelectorAll('path');
      if (!pathElements || pathElements?.length === 0) return;
      pathElements?.forEach((pathElement) => {
        if (colors?.fill) {
          pathElement.setAttribute('fill', colors?.fill);
        }
      });
    }
  }, [colors?.fill]);

  if (!ZONOSVG) {
    return null;
  }
  return <ZONOSVG ref={svgRef} width={width} height={height} />;
};
