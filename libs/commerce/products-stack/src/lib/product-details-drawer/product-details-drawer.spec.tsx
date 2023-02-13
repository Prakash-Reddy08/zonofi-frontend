import { render } from '@testing-library/react';

import ProductDetailsDrawer from './product-details-drawer';

describe('ProductDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
