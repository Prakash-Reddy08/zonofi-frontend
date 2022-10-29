import { render } from '@testing-library/react';

import PaymentDetailsCard from './payment-details-card';

describe('PaymentDetailsCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentDetailsCard />);
    expect(baseElement).toBeTruthy();
  });
});
