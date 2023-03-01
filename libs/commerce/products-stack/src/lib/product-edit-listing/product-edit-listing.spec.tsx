import { render } from '@testing-library/react';

import ProductEditListing from './product-edit-listing';

describe('ProductEditListing', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductEditListing />);
    expect(baseElement).toBeTruthy();
  });
});
