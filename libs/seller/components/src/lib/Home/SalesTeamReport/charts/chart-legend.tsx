import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

interface Props {
  data: { boxFillColor: string; boxSize?: number; label: string }[];
  textStyle?: React.CSSProperties;
}
export const ChartLegend: React.FC<Props> = ({ data, textStyle = {} }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="chart-legend-root">
      {data?.map((item, index) => (
        <div key={index} className="chart-legend-item">
          <Box fillColor={item.boxFillColor} size={item.boxSize || 10} />
          <span
            style={{
              color: '#8590A2',
              fontSize: 12,
              ...textStyle,
              ...theme.fontConfig.regular,
            }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

const Box: React.FC<{ fillColor: string; size: number }> = ({
  fillColor,
  size = 10,
}) => {
  return (
    <div
      style={{
        backgroundColor: fillColor,
        height: size,
        width: size,
        borderRadius: 12,
      }}
    ></div>
  );
};
