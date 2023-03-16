import { render } from '@testing-library/react';

import ProductEditInventory from './product-edit-inventory';

describe('ProductEditInventory', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductEditInventory />);
    expect(baseElement).toBeTruthy();
  });
});
