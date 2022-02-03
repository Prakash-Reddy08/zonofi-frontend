import React from 'react';
import { render } from '@testing-library/react-native';

import GradientText from './gradient-text';

describe('GradientText', () => {
  it('should render successfully', () => {
    const { container } = render(<GradientText />);
    expect(container).toBeTruthy();
  });
});
