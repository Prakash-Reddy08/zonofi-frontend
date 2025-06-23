import React, { useMemo } from 'react';

interface SpinnerProps {
  color?: string;
  size?: 'small' | 'medium' | 'large';
  styles?: React.CSSProperties;
}

export const Spinner: React.FC<SpinnerProps> = ({
  color = '#3B82F6',
  size = 'medium',
  styles = {},
}) => {
  const sizeConfig = useMemo(
    () => ({
      small: { width: '20px', height: '20px', borderWidth: '2px' },
      medium: { width: '40px', height: '40px', borderWidth: '4px' },
      large: { width: '60px', height: '60px', borderWidth: '6px' },
    }),
    []
  );

  const { width, height, borderWidth } = sizeConfig[size];

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        display: 'inline-block',
        ...styles,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          borderRadius: '50%',
          borderStyle: 'solid',
          borderWidth,
          borderColor: `${color} ${color} transparent transparent`,
          animation: 'spin 1s linear infinite',
        }}
      />
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};
