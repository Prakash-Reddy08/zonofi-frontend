import { render } from '@testing-library/react';

import OrderDetailsSummary from './order-details-summary';

describe('OrderDetailsSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderDetailsSummary />);
    expect(baseElement).toBeTruthy();
  });
});
