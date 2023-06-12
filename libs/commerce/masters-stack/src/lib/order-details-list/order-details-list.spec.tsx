import { render } from '@testing-library/react';

import OrderDetailsList from './order-details-list';

describe('OrderDetailsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderDetailsList />);
    expect(baseElement).toBeTruthy();
  });
});
