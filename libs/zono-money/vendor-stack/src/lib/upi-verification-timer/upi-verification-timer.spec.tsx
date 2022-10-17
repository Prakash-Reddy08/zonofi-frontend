import React from 'react';
import { render } from '@testing-library/react-native';

import UpiVerificationTimer from './upi-verification-timer';

describe('UpiVerificationTimer', () => {
  it('should render successfully', () => {
    const { container } = render(<UpiVerificationTimer />);
    expect(container).toBeTruthy();
  });
});
