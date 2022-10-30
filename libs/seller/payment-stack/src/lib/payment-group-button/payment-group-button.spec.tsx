import { render } from '@testing-library/react';

import PaymentGroupButton from './payment-group-button';

describe('PaymentGroupButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentGroupButton />);
    expect(baseElement).toBeTruthy();
  });
});
