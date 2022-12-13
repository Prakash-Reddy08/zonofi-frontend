import { render } from '@testing-library/react';

import PaymentLinkMenu from './payment-link-menu';

describe('PaymentLinkMenu', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentLinkMenu />);
    expect(baseElement).toBeTruthy();
  });
});
