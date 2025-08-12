// Mock implementation of react-native-linear-gradient for web
import React from 'react';

const LinearGradient = (props) => {
  const { colors, start, end, style, children, ...restProps } = props;

  // Convert start and end coordinates to CSS values
  const getDirection = () => {
    if (!start || !end) return '180deg'; // Default to top-to-bottom

    // Simple directional mapping
    if (start.x === 0 && start.y === 0 && end.x === 1 && end.y === 1)
      return '135deg'; // top-left to bottom-right
    if (start.x === 0 && start.y === 0 && end.x === 1 && end.y === 0)
      return '90deg'; // left to right
    if (start.x === 0 && start.y === 0 && end.x === 0 && end.y === 1)
      return '180deg'; // top to bottom

    return '180deg'; // Default
  };

  // Create a CSS linear gradient
  const backgroundImage = `linear-gradient(${getDirection()}, ${colors.join(
    ', '
  )})`;

  return (
    <div
      style={{
        ...style,
        backgroundImage,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
      {...restProps}
    >
      {children}
    </div>
  );
};

LinearGradient.defaultProps = {
  start: { x: 0, y: 0 },
  end: { x: 0, y: 1 },
  colors: ['#fff', '#000'],
  locations: null,
};

export default LinearGradient;
