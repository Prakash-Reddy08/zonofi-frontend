import { render } from '@testing-library/react';

import PoOrderDetailsList from './po-order-details-list';

describe('PoOrderDetailsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PoOrderDetailsList />);
    expect(baseElement).toBeTruthy();
  });
});
