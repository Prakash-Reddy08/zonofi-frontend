import { render } from '@testing-library/react';

import PaymentDetailsHeader from './payment-details-header';

describe('PaymentDetailsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentDetailsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
