import React from 'react';
import { render } from '@testing-library/react-native';

import ShimmerView from './shimmer-view';

describe('ShimmerView', () => {
  it('should render successfully', () => {
    const { container } = render(<ShimmerView />);
    expect(container).toBeTruthy();
  });
});
