import React from 'react';
import { render } from '@testing-library/react-native';

import RecordPaymentForm from './record-payment-form';

describe('RecordPaymentForm', () => {
  it('should render successfully', () => {
    const { container } = render(<RecordPaymentForm />);
    expect(container).toBeTruthy();
  });
});
