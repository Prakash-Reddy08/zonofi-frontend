import React, { ReactNode, useRef, MouseEvent, CSSProperties } from 'react';
import './touchable-opacity.scss';

interface TouchableOpacityProps {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  onPress?: (event: MouseEvent<HTMLDivElement>) => void;
  style?: CSSProperties;
}

export const TouchableOpacity: React.FC<TouchableOpacityProps> = ({
  children,
  className = '',
  disabled = false,
  onPress,
  style = {},
}) => {
  const rippleRef = useRef<HTMLDivElement>(null);

  const createRipple = (event: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;

    const container = rippleRef.current;
    if (!container) return;

    const circle = document.createElement('span');
    const diameter = Math.max(container.clientWidth, container.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${
      event.clientX - container.getBoundingClientRect().left - radius
    }px`;
    circle.style.top = `${
      event.clientY - container.getBoundingClientRect().top - radius
    }px`;
    circle.className = 'ripple';

    const existingRipple = container.getElementsByClassName('ripple')[0];
    if (existingRipple) {
      existingRipple.remove();
    }

    container.appendChild(circle);
  };

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!disabled) {
      createRipple(event);
      onPress?.(event);
    }
  };

  const containerStyle: CSSProperties = {
    display: 'inline-flex',
    position: 'relative',
    overflow: 'hidden',
    userSelect: 'none',
    ...style,
  };

  return (
    <div
      ref={rippleRef}
      style={containerStyle}
      className={`touchable-opacity ${className} ${disabled ? 'disabled' : ''}`}
      onClick={handleClick}
      tabIndex={disabled ? -1 : 0}
    >
      {children}
    </div>
  );
};
