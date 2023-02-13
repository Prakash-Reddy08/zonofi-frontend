import { render } from '@testing-library/react';

import ProductDetailsHeader from './product-details-header';

describe('ProductDetailsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
