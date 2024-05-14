import { render } from '@testing-library/react';

import ProductSearchCard from './product-search-card';

describe('ProductSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
