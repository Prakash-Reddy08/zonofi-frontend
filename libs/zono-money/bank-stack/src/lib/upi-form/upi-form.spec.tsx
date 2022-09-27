import { render } from '@testing-library/react';

import UpiForm from './upi-form';

describe('UpiForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UpiForm />);
    expect(baseElement).toBeTruthy();
  });
});
