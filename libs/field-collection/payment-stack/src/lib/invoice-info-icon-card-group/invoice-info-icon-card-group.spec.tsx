import React from 'react';
import { render } from '@testing-library/react-native';

import InvoiceInfoIconCardGroup from './invoice-info-icon-card-group';

describe('InvoiceInfoIconCardGroup', () => {
  it('should render successfully', () => {
    const { container } = render(<InvoiceInfoIconCardGroup />);
    expect(container).toBeTruthy();
  });
});
