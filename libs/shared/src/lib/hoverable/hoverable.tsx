import React from 'react';

interface HoverableProps {
  children: (isHovered: boolean) => React.ReactNode;
}

export const Hoverable: React.FC<HoverableProps> = ({ children }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children(isHovered)}
    </div>
  );
};