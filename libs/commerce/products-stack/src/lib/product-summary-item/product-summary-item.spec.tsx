import { render } from '@testing-library/react';

import ProductSummaryItem from './product-summary-item';

describe('ProductSummaryItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductSummaryItem />);
    expect(baseElement).toBeTruthy();
  });
});
