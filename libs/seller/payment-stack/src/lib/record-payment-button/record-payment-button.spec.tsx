import { render } from '@testing-library/react';

import RecordPaymentButton from './record-payment-button';

describe('RecordPaymentButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RecordPaymentButton />);
    expect(baseElement).toBeTruthy();
  });
});
