import { render } from '@testing-library/react';

import OrderDetailsTable from './order-details-table';

describe('OrderDetailsTable', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderDetailsTable />);
    expect(baseElement).toBeTruthy();
  });
});
