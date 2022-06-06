import React from 'react';
import { render } from '@testing-library/react-native';

import UpiOptionsWeb from './upi-options-web';

describe('UpiOptionsWeb', () => {
  it('should render successfully', () => {
    const { container } = render(<UpiOptionsWeb />);
    expect(container).toBeTruthy();
  });
});
