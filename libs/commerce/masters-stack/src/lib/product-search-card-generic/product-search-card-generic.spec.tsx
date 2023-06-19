import { render } from '@testing-library/react';

import ProductSearchCardGeneric from './product-search-card-generic';

describe('ProductSearchCardGeneric', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductSearchCardGeneric />);
    expect(baseElement).toBeTruthy();
  });
});
