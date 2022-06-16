import React from 'react';
import { render } from '@testing-library/react-native';

import GradientBorderCard from './gradient-border-card';

describe('GradientBorderCard', () => {
  it('should render successfully', () => {
    const { container } = render(<GradientBorderCard />);
    expect(container).toBeTruthy();
  });
});
