import { useEffect, useState } from 'react';
import Parser from 'html-react-parser';

export function customizeSvg(svg: string, fill: string) {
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
  }, []);

  const changeIconColor = (color: string) => {
    const modifiedSvg = svgContent.replace(/fill="[^"]+"/g, `fill="${color}"`);
    return modifiedSvg;
  };

  return Parser(changeIconColor(fill));
}
