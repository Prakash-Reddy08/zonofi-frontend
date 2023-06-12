import { render } from '@testing-library/react';

import PoOrderDetailsSummary from './po-order-details-summary';

describe('PoOrderDetailsSummary', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PoOrderDetailsSummary />);
    expect(baseElement).toBeTruthy();
  });
});
