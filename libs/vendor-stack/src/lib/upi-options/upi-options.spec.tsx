import React from 'react';
import { render } from '@testing-library/react-native';

import UpiOptions from './upi-options';

describe('UpiOptions', () => {
  it('should render successfully', () => {
    const { container } = render(<UpiOptions />);
    expect(container).toBeTruthy();
  });
});
