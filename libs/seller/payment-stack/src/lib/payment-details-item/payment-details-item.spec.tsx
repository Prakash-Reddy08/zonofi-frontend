import { render } from '@testing-library/react';

import PaymentDetailsItem from './payment-details-item';

describe('PaymentDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentDetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
