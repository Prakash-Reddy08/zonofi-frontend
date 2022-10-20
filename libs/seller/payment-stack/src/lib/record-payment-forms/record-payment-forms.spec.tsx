import React from 'react';
import { render } from '@testing-library/react-native';

import RecordPaymentForms from './record-payment-forms';

describe('RecordPaymentForms', () => {
  it('should render successfully', () => {
    const { container } = render(<RecordPaymentForms />);
    expect(container).toBeTruthy();
  });
});
