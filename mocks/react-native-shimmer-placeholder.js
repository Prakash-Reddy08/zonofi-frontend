import React from 'react';

// Mock shimmer placeholder component
const ShimmerPlaceholder = ({ children, ...props }) => {
  return React.createElement('div', props, children);
};

ShimmerPlaceholder.createShimmerPlaceholder = () => ShimmerPlaceholder;

export default ShimmerPlaceholder;
module.exports = ShimmerPlaceholder;
