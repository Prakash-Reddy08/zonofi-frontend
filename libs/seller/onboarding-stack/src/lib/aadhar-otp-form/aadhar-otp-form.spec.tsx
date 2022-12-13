import { render } from '@testing-library/react';

import AadharOtpForm from './aadhar-otp-form';

describe('AadharOtpForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AadharOtpForm />);
    expect(baseElement).toBeTruthy();
  });
});
