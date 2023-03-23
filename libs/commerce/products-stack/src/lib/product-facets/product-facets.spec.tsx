import { render } from '@testing-library/react';

import ProductFacets from './product-facets';

describe('ProductFacets', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductFacets />);
    expect(baseElement).toBeTruthy();
  });
});
