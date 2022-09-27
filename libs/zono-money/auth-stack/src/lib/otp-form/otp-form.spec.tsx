import React from 'react';
import { render } from '@testing-library/react-native';

import { OtpCardForm } from './otp-form';

describe('OtpCardForm', () => {
  it('should render successfully', () => {
    const { container } = render(<OtpCardForm mobileNumber="" otpCode="" />);
    expect(container).toBeTruthy();
  });
});
