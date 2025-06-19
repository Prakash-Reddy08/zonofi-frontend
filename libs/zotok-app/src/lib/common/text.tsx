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
  style = {},
}) => {
  const textStyle: React.CSSProperties = {
    ...(numberOfLines && {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: '-webkit-box',
      WebkitLineClamp: numberOfLines,
      WebkitBoxOrient: 'vertical',
    }),
    ...style,
  };

  return (
    <span style={textStyle} className={className}>
      {children}
    </span>
  );
};
