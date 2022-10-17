import React from 'react';
import { render } from '@testing-library/react-native';

import InvoiceDetailsCard from './invoice-details-card';

describe('InvoiceDetailsCard', () => {
  it('should render successfully', () => {
    const { container } = render(<InvoiceDetailsCard />);
    expect(container).toBeTruthy();
  });
});
