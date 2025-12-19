import React from 'react';

const EasyIcon = ({ size = 20, color = '#000', ...props }) => (
  <span
    {...props}
    style={{
      fontSize: size,
      color,
      fontFamily: 'monospace',
    }}
  >
    ⭐
  </span>
);

export default EasyIcon;
