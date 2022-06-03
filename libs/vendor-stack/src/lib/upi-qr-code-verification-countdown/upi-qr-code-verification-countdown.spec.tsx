import React from 'react';
import { render } from '@testing-library/react-native';

import UpiQrCodeVerificationCountdown from './upi-qr-code-verification-countdown';

describe('UpiQrCodeVerificationCountdown', () => {
  it('should render successfully', () => {
    const { container } = render(<UpiQrCodeVerificationCountdown />);
    expect(container).toBeTruthy();
  });
});
