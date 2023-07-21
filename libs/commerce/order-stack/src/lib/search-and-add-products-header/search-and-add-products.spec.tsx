import { render } from '@testing-library/react';

import SearchAndAddProductsHeader from './search-and-add-products';

describe('SearchAndAddProductsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchAndAddProductsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
