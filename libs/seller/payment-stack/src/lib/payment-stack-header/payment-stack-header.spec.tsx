import React from 'react';
import { render } from '@testing-library/react-native';

import PaymentStackHeader from './payment-stack-header';

describe('PaymentStackHeader', () => {
  it('should render successfully', () => {
    const { container } = render(<PaymentStackHeader />);
    expect(container).toBeTruthy();
  });
});
