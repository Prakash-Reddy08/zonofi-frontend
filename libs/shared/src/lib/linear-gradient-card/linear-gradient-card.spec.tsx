import React from 'react';
import { render } from '@testing-library/react-native';

import LinearGradientCard from './linear-gradient-card';

describe('LinearGradientCard', () => {
  it('should render successfully', () => {
    const { container } = render(<LinearGradientCard />);
    expect(container).toBeTruthy();
  });
});
