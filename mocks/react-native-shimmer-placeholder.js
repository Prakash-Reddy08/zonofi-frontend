import React from 'react';

// Mock shimmer placeholder component
const ShimmerPlaceholder = ({ children, ...props }) => {
  return React.createElement('div', props, children);
};

const createShimmerPlaceholder = () => ShimmerPlaceholder;

ShimmerPlaceholder.createShimmerPlaceholder = createShimmerPlaceholder;

export default ShimmerPlaceholder;
export { createShimmerPlaceholder };
