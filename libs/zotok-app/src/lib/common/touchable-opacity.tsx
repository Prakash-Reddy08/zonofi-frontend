import React, { ReactNode, useState, MouseEvent, CSSProperties } from 'react';

interface TouchableOpacityProps {
  activeOpacity?: number;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  hitSlop?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
  onPress?: (event: MouseEvent<HTMLDivElement>) => void;
}

export const TouchableOpacity: React.FC<TouchableOpacityProps> = ({
  activeOpacity = 0.7,
  children,
  className = '',
  disabled = false,
  hitSlop,
  onPress,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => !disabled && setIsPressed(true);
  const handleMouseUp = () => !disabled && setIsPressed(false);
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    !disabled && onPress?.(event);
  };

  const hitSlopStyle = hitSlop
    ? {
        paddingTop: hitSlop.top,
        paddingBottom: hitSlop.bottom,
        paddingLeft: hitSlop.left,
        paddingRight: hitSlop.right,
      }
    : {};

  const touchableStyle: CSSProperties = {
    display: 'flex',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'opacity 0.2s ease-in-out',
    opacity: disabled ? 0.5 : isPressed ? activeOpacity : 1,
    ...hitSlopStyle,
  };

  return (
    <div
      style={touchableStyle}
      className={className}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={handleClick}
    >
      {children}
    </div>
  );
};
