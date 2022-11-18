import { render } from '@testing-library/react';

import QrCode from './qr-code';

describe('QrCode', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<QrCode />);
    expect(baseElement).toBeTruthy();
  });
});
