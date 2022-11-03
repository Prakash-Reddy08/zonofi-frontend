import { render } from '@testing-library/react';

import PaymentDetailsCardItem from './payment-details-card-item';

describe('PaymentDetailsCardItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentDetailsCardItem />);
    expect(baseElement).toBeTruthy();
  });
});
