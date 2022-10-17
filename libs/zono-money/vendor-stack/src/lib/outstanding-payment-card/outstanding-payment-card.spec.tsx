import { render } from '@testing-library/react';

import OutstandingPaymentCard from './outstanding-payment-card';

describe('OutstandingPaymentCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OutstandingPaymentCard />);
    expect(baseElement).toBeTruthy();
  });
});
