import { render } from '@testing-library/react';

import PaymentFilter from './payment-filter';

describe('PaymentFilter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentFilter />);
    expect(baseElement).toBeTruthy();
  });
});
