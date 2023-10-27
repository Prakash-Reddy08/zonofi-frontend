import { render } from '@testing-library/react';

import DualOtpForm from './dual-otp-form';

describe('DualOtpForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DualOtpForm />);
    expect(baseElement).toBeTruthy();
  });
});
