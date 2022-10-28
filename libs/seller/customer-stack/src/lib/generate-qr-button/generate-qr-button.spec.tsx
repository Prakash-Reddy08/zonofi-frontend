import { render } from '@testing-library/react';

import GenerateQrButton from './generate-qr-button';

describe('GenerateQrButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GenerateQrButton />);
    expect(baseElement).toBeTruthy();
  });
});
