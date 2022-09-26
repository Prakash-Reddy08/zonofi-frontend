import React from 'react';
import { render } from '@testing-library/react-native';

import ButtonInvoiceScreen from './button-invoice-screen';

describe('ButtonInvoiceScreen', () => {
  it('should render successfully', () => {
    const { container } = render(<ButtonInvoiceScreen />);
    expect(container).toBeTruthy();
  });
});
