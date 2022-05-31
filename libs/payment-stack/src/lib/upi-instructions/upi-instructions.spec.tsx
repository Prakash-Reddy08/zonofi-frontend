import { render } from '@testing-library/react';

import UpiInstructions from './upi-instructions';

describe('UpiInstructions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UpiInstructions />);
    expect(baseElement).toBeTruthy();
  });
});
