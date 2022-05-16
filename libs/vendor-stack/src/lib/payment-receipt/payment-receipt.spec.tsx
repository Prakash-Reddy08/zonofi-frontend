import React from 'react';
import { render } from '@testing-library/react-native';

import PaymentReceipt from './payment-receipt';

describe('PaymentReceipt', () => {
  it('should render successfully', () => {
    const { container } = render(<PaymentReceipt />);
    expect(container).toBeTruthy();
  });
});
