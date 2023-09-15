import React, { useEffect, useState, useMemo } from 'react';
import Parser from 'html-react-parser';

/* eslint-disable-next-line */
export interface CustomSvgProps {
  svg: string;
  colors: { fill?: string; stroke?: string };
  height?: string | number;
  width?: string | number;
}

export const CustomSvg: React.FC<CustomSvgProps> = ({
  svg,
  colors,
  height,
  width,
}) => {
  const [svgContent, setSvgContent] = useState('');

  useEffect(() => {
    const fetchSvgFile = async () => {
      try {
        const response = await fetch(svg);
        const svgText = await response.text();
        setSvgContent(svgText);
      } catch (error) {
        console.error('Failed to fetch SVG file:', error);
      }
    };

    fetchSvgFile();
  }, [svg]);

  const changeIconColor = (value: 'fill' | 'stroke', color: string) => {
    let modifiedSvg = svgContent;
    if (value === 'fill') {
      modifiedSvg = modifiedSvg.replace(/fill="[^"]+"/g, `fill="${color}"`);
    } else if (value === 'stroke') {
      modifiedSvg = modifiedSvg.replace(/stroke="[^"]+"/g, `stroke="${color}"`);
    }
    return modifiedSvg;
  };

  let finalSvg = '';

  if (colors.fill) {
    finalSvg = changeIconColor('fill', colors.fill);
  }
  if (colors.stroke) {
    finalSvg = changeIconColor('stroke', colors.stroke);
  }

  if (height) {
    finalSvg = finalSvg.replace(/height="[^"]+"/g, `height="${height}"`);
  }
  if (width) {
    finalSvg = finalSvg.replace(/width="[^"]+"/g, `width="${width}"`);
  }

  const parsedSvg = useMemo(() => Parser(finalSvg), [finalSvg]);

  return <>{parsedSvg}</>;
};

export default CustomSvg;
