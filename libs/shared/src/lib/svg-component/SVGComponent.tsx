import React, { useEffect, useRef } from 'react';

export interface SVGComponentProps {
  svg: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  colors: { fill?: string; stroke?: string };
  height?: string | number;
  width?: string | number;
}

export const SVGComponent: React.FC<SVGComponentProps> = ({
  svg: SVGComponent,
  colors,
  height,
  width,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svgElement = svgRef.current;
    if (svgElement && colors?.fill) {
      const pathElement = svgElement.querySelector('path');
      if (!pathElement) return;
      pathElement.setAttribute('fill', colors?.fill);
    }
  }, [colors?.fill]);

  if (!SVGComponent) {
    return null;
  }
  return <SVGComponent ref={svgRef} width={width} height={height} />;
};
