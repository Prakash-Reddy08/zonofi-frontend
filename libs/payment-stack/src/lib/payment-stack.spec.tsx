import { render } from '@testing-library/react';

import PaymentStack from './payment-stack';

describe('PaymentStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentStack />);
    expect(baseElement).toBeTruthy();
  });
});
