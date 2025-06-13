import { render } from '@testing-library/react';

import { PaymentsList } from './payments-list';

describe('PaymentsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentsList />);
    expect(baseElement).toBeTruthy();
  });
});
