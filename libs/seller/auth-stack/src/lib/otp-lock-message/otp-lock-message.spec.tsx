import { render } from '@testing-library/react';

import OtpLockMessage from './otp-lock-message';

describe('OtpLockMessage', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OtpLockMessage />);
    expect(baseElement).toBeTruthy();
  });
});
