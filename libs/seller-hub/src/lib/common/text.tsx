import React, { CSSProperties, ReactNode } from 'react';

interface TextProps {
  children?: ReactNode;
  className?: string;
  numberOfLines?: number;
  style?: CSSProperties;
}

export const Text: React.FC<TextProps> = ({
  children,
  className = '',
  numberOfLines,
  style,
}) => {
  const textStyle: CSSProperties = {
    ...(numberOfLines && {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      WebkitLineClamp: numberOfLines,
      WebkitBoxOrient: 'vertical',
    }),
  };

  return (
    <span style={{ ...textStyle, ...style }} className={className}>
      {children}
    </span>
  );
};
