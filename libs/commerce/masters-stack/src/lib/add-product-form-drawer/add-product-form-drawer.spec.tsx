import { render } from '@testing-library/react';

import AddProductFormDrawer from './add-product-form-drawer';

describe('AddProductFormDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddProductFormDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
