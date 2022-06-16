import React from 'react';
import { render } from '@testing-library/react-native';

import ShimmerText from './shimmer-text';

describe('ShimmerText', () => {
  it('should render successfully', () => {
    const { container } = render(<ShimmerText />);
    expect(container).toBeTruthy();
  });
});
