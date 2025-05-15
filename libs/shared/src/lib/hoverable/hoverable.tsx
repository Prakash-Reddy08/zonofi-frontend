import React from 'react';

interface HoverableProps {
  children: (isHovered: boolean) => React.ReactNode;
  style?: any;
}

export const Hoverable: React.FC<HoverableProps> = ({ children, style }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ ...(style ? style : {}), cursor: 'pointer' }}
    >
      {children(isHovered)}
    </div>
  );
};
