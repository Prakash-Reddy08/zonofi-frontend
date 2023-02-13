import { render } from '@testing-library/react';

import ProductDetailsInputItem from './product-details-input-item';

describe('ProductDetailsInputItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsInputItem />);
    expect(baseElement).toBeTruthy();
  });
});
