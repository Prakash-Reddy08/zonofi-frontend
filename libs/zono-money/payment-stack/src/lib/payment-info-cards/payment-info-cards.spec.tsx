import { render } from '@testing-library/react';

import PaymentInfoCards from './payment-info-cards';

describe('PaymentInfoCards', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentInfoCards />);
    expect(baseElement).toBeTruthy();
  });
});
