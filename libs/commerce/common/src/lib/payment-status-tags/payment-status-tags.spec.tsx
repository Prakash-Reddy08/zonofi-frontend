import { render } from '@testing-library/react';

import PaymentStatusTags from './payment-status-tags';

describe('PaymentStatusTags', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PaymentStatusTags />);
    expect(baseElement).toBeTruthy();
  });
});
