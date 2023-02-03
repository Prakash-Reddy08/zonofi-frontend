import { render } from '@testing-library/react';

import CreateProductHeader from './create-product-header';

describe('CreateProductHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateProductHeader />);
    expect(baseElement).toBeTruthy();
  });
});
