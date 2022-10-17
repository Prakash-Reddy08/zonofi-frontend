import { render } from '@testing-library/react';

import OtpForm from './otp-form';

describe('OtpForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OtpForm />);
    expect(baseElement).toBeTruthy();
  });
});
