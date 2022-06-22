import React from 'react';
import { render } from '@testing-library/react-native';

import ManualPaymentInfoForm from './manual-payment-info-form';

describe('ManualPaymentInfoForm', () => {
  it('should render successfully', () => {
    const { container } = render(<ManualPaymentInfoForm />);
    expect(container).toBeTruthy();
  });
});
