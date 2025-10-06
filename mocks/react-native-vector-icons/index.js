import React from 'react';

// Mock icon component
const Icon = ({ name, size = 20, color = '#000', ...props }) => {
  return React.createElement(
    'span',
    {
      ...props,
      style: {
        fontSize: size,
        color,
        fontFamily: 'monospace',
        ...props.style,
      },
    },
    '⭐'
  );
};

// Create icon set mock
const createIconSet = () => Icon;
const createIconSetFromFontello = () => Icon;
const createIconSetFromIcoMoon = () => Icon;

export { createIconSet, createIconSetFromFontello, createIconSetFromIcoMoon };

export default Icon;
