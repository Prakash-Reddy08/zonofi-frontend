import React from 'react';
import { render } from '@testing-library/react-native';

import RoundedGradientIcon from './rounded-gradient-icon';

describe('RoundedGradientIcon', () => {
  it('should render successfully', () => {
    const { container } = render(<RoundedGradientIcon />);
    expect(container).toBeTruthy();
  });
});
