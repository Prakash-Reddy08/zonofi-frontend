import React from 'react';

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

export default Icon;
// module.exports = Icon;
