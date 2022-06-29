import { render } from '@testing-library/react';

import QrPayment from './qr-code-payment';

describe('QrPayment', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<QrPayment />);
    expect(baseElement).toBeTruthy();
  });
});
