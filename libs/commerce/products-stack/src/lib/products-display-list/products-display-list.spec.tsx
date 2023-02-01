import { render } from '@testing-library/react';

import ProductsDisplayList from './products-display-list';

describe('ProductsDisplayList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductsDisplayList />);
    expect(baseElement).toBeTruthy();
  });
});
