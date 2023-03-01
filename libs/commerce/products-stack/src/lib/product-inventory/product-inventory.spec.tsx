import { render } from '@testing-library/react';

import ProductInventory from './product-inventory';

describe('ProductInventory', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductInventory />);
    expect(baseElement).toBeTruthy();
  });
});
