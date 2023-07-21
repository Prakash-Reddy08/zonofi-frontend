import { render } from '@testing-library/react';

import CheckoutSuccessModal from './checkout-success-modal';

describe('CheckoutSuccessModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CheckoutSuccessModal />);
    expect(baseElement).toBeTruthy();
  });
});
