import { render } from '@testing-library/react';

import ProductsHeader from './products-header';

describe('ProductsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
