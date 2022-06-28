import { render } from '@testing-library/react';

import QrCodePayment from './qr-code-payment';

describe('QrCodePayment', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<QrCodePayment />);
    expect(baseElement).toBeTruthy();
  });
});
